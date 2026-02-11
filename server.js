const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
const SETTINGS_FILE = path.join(__dirname, '.settings.json');

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// --- Settings helpers ---
function loadSettings() {
  try {
    if (fs.existsSync(SETTINGS_FILE)) {
      return JSON.parse(fs.readFileSync(SETTINGS_FILE, 'utf-8'));
    }
  } catch (_) {}
  return { openai: '', anthropic: '', stability: '', elevenlabs: '' };
}

function saveSettings(settings) {
  fs.writeFileSync(SETTINGS_FILE, JSON.stringify(settings, null, 2));
}

function maskKey(key) {
  if (!key || key.length < 8) return key ? '****' : '';
  return key.slice(0, 4) + '****' + key.slice(-4);
}

// --- API: Settings ---
app.get('/api/settings', (_req, res) => {
  const s = loadSettings();
  res.json({
    openai: maskKey(s.openai),
    anthropic: maskKey(s.anthropic),
    stability: maskKey(s.stability),
    elevenlabs: maskKey(s.elevenlabs),
    hasOpenai: !!s.openai,
    hasAnthropic: !!s.anthropic,
    hasStability: !!s.stability,
    hasElevenlabs: !!s.elevenlabs,
  });
});

app.post('/api/settings', (req, res) => {
  const current = loadSettings();
  const body = req.body;
  // Only overwrite keys that are provided and non-empty
  if (body.openai) current.openai = body.openai;
  if (body.anthropic) current.anthropic = body.anthropic;
  if (body.stability) current.stability = body.stability;
  if (body.elevenlabs) current.elevenlabs = body.elevenlabs;
  saveSettings(current);
  res.json({ success: true, message: 'Settings saved.' });
});

app.delete('/api/settings/:provider', (req, res) => {
  const current = loadSettings();
  const provider = req.params.provider;
  if (current[provider] !== undefined) {
    current[provider] = '';
    saveSettings(current);
    res.json({ success: true, message: `${provider} key removed.` });
  } else {
    res.status(400).json({ error: 'Unknown provider.' });
  }
});

// --- API: Content Generation ---
async function callOpenAI(apiKey, messages, model = 'gpt-4o') {
  const resp = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({ model, messages, max_tokens: 2048 }),
  });
  if (!resp.ok) {
    const err = await resp.text();
    throw new Error(`OpenAI error ${resp.status}: ${err}`);
  }
  const data = await resp.json();
  return data.choices[0].message.content;
}

async function callAnthropic(apiKey, prompt, model = 'claude-sonnet-4-20250514') {
  const resp = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify({
      model,
      max_tokens: 2048,
      messages: [{ role: 'user', content: prompt }],
    }),
  });
  if (!resp.ok) {
    const err = await resp.text();
    throw new Error(`Anthropic error ${resp.status}: ${err}`);
  }
  const data = await resp.json();
  return data.content[0].text;
}

async function generateContent(settings, systemPrompt, userPrompt, preferredProvider) {
  // Try preferred provider first, then fallback
  const providers = preferredProvider === 'anthropic'
    ? ['anthropic', 'openai']
    : ['openai', 'anthropic'];

  for (const provider of providers) {
    const key = settings[provider];
    if (!key) continue;
    try {
      if (provider === 'openai') {
        return {
          content: await callOpenAI(key, [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: userPrompt },
          ]),
          provider: 'OpenAI',
        };
      } else {
        return {
          content: await callAnthropic(key, `${systemPrompt}\n\n${userPrompt}`),
          provider: 'Anthropic',
        };
      }
    } catch (err) {
      console.error(`${provider} failed:`, err.message);
      continue;
    }
  }
  throw new Error('No API keys configured or all providers failed. Add keys in Settings.');
}

// Blog Post Generator
app.post('/api/generate/blog', async (req, res) => {
  try {
    const settings = loadSettings();
    const { topic, tone, length, keywords } = req.body;
    const systemPrompt = `You are an expert content writer for DiscoverMake, an on-demand software marketplace. Write engaging, well-structured blog posts with proper headings, paragraphs, and formatting using markdown.`;
    const userPrompt = `Write a ${length || 'medium-length'} blog post about: "${topic}"\nTone: ${tone || 'professional'}\n${keywords ? `Include these keywords naturally: ${keywords}` : ''}\n\nFormat with markdown headings, bullet points where appropriate, and a compelling introduction and conclusion.`;
    const result = await generateContent(settings, systemPrompt, userPrompt, req.body.provider);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Social Media Post Generator
app.post('/api/generate/social', async (req, res) => {
  try {
    const settings = loadSettings();
    const { platform, topic, tone, includeHashtags } = req.body;
    const systemPrompt = `You are a social media marketing expert for DiscoverMake. Create compelling social media posts optimized for the specified platform.`;
    const userPrompt = `Create a ${platform || 'LinkedIn'} post about: "${topic}"\nTone: ${tone || 'engaging'}\n${includeHashtags ? 'Include relevant hashtags.' : 'No hashtags.'}\n\nMake it platform-appropriate in length and style.`;
    const result = await generateContent(settings, systemPrompt, userPrompt, req.body.provider);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Video Script Generator
app.post('/api/generate/video-script', async (req, res) => {
  try {
    const settings = loadSettings();
    const { topic, duration, style, audience } = req.body;
    const systemPrompt = `You are a professional video script writer for DiscoverMake. Write engaging video scripts with clear scene directions, narration, and timing cues.`;
    const userPrompt = `Write a ${duration || '60-second'} video script about: "${topic}"\nStyle: ${style || 'explainer'}\nTarget audience: ${audience || 'startup founders'}\n\nInclude:\n- Scene descriptions in [brackets]\n- Narration text\n- On-screen text suggestions\n- Timing cues`;
    const result = await generateContent(settings, systemPrompt, userPrompt, req.body.provider);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Lead Magnet Generator
app.post('/api/generate/lead-magnet', async (req, res) => {
  try {
    const settings = loadSettings();
    const { type, topic, audience, valueProposition } = req.body;
    const systemPrompt = `You are a lead generation and conversion optimization expert for DiscoverMake. Create compelling lead magnets that provide genuine value to attract and convert potential customers.`;
    const userPrompt = `Create a ${type || 'checklist'} lead magnet about: "${topic}"\nTarget audience: ${audience || 'startup founders'}\nValue proposition: ${valueProposition || 'helping them build software faster'}\n\nMake it actionable, specific, and genuinely valuable. Format with markdown.`;
    const result = await generateContent(settings, systemPrompt, userPrompt, req.body.provider);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Email Campaign Generator
app.post('/api/generate/email', async (req, res) => {
  try {
    const settings = loadSettings();
    const { campaignType, subject, audience, goal, numEmails } = req.body;
    const systemPrompt = `You are an email marketing expert for DiscoverMake. Write compelling email sequences that drive engagement and conversions.`;
    const userPrompt = `Create a ${numEmails || '3'}-email ${campaignType || 'nurture'} sequence.\nSubject/Theme: "${subject}"\nAudience: ${audience || 'potential customers'}\nGoal: ${goal || 'conversion'}\n\nFor each email provide:\n- Subject line\n- Preview text\n- Email body (with formatting)\n- CTA button text`;
    const result = await generateContent(settings, systemPrompt, userPrompt, req.body.provider);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// SEO Content Optimizer
app.post('/api/generate/seo', async (req, res) => {
  try {
    const settings = loadSettings();
    const { url, content, targetKeywords, contentType } = req.body;
    const systemPrompt = `You are an SEO expert for DiscoverMake. Analyze and optimize content for search engines while maintaining readability and engagement.`;
    const userPrompt = `Optimize the following for SEO:\n${url ? `URL: ${url}` : ''}\nContent type: ${contentType || 'blog post'}\nTarget keywords: ${targetKeywords || 'software marketplace, templates, experts'}\n\nContent to optimize:\n${content || 'No content provided - generate a fully SEO-optimized piece on the given keywords.'}\n\nProvide:\n1. SEO score and analysis\n2. Optimized title tag and meta description\n3. Keyword density recommendations\n4. Content structure improvements\n5. Optimized version of the content`;
    const result = await generateContent(settings, systemPrompt, userPrompt, req.body.provider);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Image Prompt Generator (generates prompts for image AI)
app.post('/api/generate/image-prompt', async (req, res) => {
  try {
    const settings = loadSettings();
    const { description, style, dimensions, purpose } = req.body;
    const systemPrompt = `You are an AI image prompt engineering expert. Create detailed, effective prompts for AI image generation tools (DALL-E, Stable Diffusion, Midjourney).`;
    const userPrompt = `Create 3 detailed image generation prompts for:\nDescription: "${description}"\nStyle: ${style || 'modern, professional'}\nDimensions: ${dimensions || '1920x1080'}\nPurpose: ${purpose || 'marketing material'}\n\nFor each prompt include:\n- The full prompt text\n- Negative prompt suggestions\n- Recommended settings/parameters`;
    const result = await generateContent(settings, systemPrompt, userPrompt, req.body.provider);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Image Generation (via Stability AI)
app.post('/api/generate/image', async (req, res) => {
  try {
    const settings = loadSettings();
    if (!settings.stability) {
      return res.status(400).json({ error: 'Stability AI key not configured. Add it in Settings.' });
    }
    const { prompt, negativePrompt, width, height } = req.body;
    const resp = await fetch(
      'https://api.stability.ai/v1/generation/stable-diffusion-xl-1024-v1-0/text-to-image',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${settings.stability}`,
        },
        body: JSON.stringify({
          text_prompts: [
            { text: prompt, weight: 1 },
            ...(negativePrompt ? [{ text: negativePrompt, weight: -1 }] : []),
          ],
          cfg_scale: 7,
          width: width || 1024,
          height: height || 1024,
          steps: 30,
          samples: 1,
        }),
      }
    );
    if (!resp.ok) {
      const err = await resp.text();
      throw new Error(`Stability AI error ${resp.status}: ${err}`);
    }
    const data = await resp.json();
    res.json({
      image: `data:image/png;base64,${data.artifacts[0].base64}`,
      provider: 'Stability AI',
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// --- SPA fallback: serve index.html for all non-API routes ---
app.get('/{*splat}', (_req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`DiscoverMake Content Engine running at http://localhost:${PORT}`);
});
