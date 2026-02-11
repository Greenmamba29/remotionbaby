/* ===== DiscoverMake Content Engine — Frontend Application ===== */

(function () {
  'use strict';

  // --- State ---
  let currentRoute = '/';
  let apiStatus = { hasOpenai: false, hasAnthropic: false, hasStability: false, hasElevenlabs: false };
  let generatedOutputs = {}; // per-route output cache

  // --- Toast system ---
  function showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(100%)';
      toast.style.transition = 'all 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  }

  // --- API helpers ---
  async function apiGet(url) {
    const resp = await fetch(url);
    return resp.json();
  }

  async function apiPost(url, body) {
    const resp = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    return resp.json();
  }

  async function apiDelete(url) {
    const resp = await fetch(url, { method: 'DELETE' });
    return resp.json();
  }

  // --- Update API status indicator ---
  async function refreshApiStatus() {
    try {
      apiStatus = await apiGet('/api/settings');
      const statusEl = document.getElementById('header-status');
      const hasAny = apiStatus.hasOpenai || apiStatus.hasAnthropic;
      statusEl.innerHTML = hasAny
        ? `<span class="status-dot"></span><span>Engine ready</span>`
        : `<span class="status-dot inactive"></span><span>No API keys configured</span>`;
    } catch (_) {}
  }

  // --- Simple markdown to HTML ---
  function md(text) {
    if (!text) return '';
    let html = text
      // Code blocks
      .replace(/```(\w*)\n([\s\S]*?)```/g, '<pre><code>$2</code></pre>')
      // Inline code
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      // Headers
      .replace(/^### (.+)$/gm, '<h3>$1</h3>')
      .replace(/^## (.+)$/gm, '<h2>$1</h2>')
      .replace(/^# (.+)$/gm, '<h1>$1</h1>')
      // Bold
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      // Italic
      .replace(/\*(.+?)\*/g, '<em>$1</em>')
      // Unordered lists
      .replace(/^[-*] (.+)$/gm, '<li>$1</li>')
      // Ordered lists
      .replace(/^\d+\. (.+)$/gm, '<li>$1</li>')
      // Horizontal rule
      .replace(/^---$/gm, '<hr>')
      // Paragraphs (newlines)
      .replace(/\n\n/g, '</p><p>')
      .replace(/\n/g, '<br>');
    // Wrap consecutive <li> in <ul>
    html = html.replace(/((?:<li>.*?<\/li>\s*)+)/g, '<ul>$1</ul>');
    return `<p>${html}</p>`;
  }

  // --- Copy to clipboard ---
  function copyOutput(route) {
    const output = generatedOutputs[route];
    if (output) {
      navigator.clipboard.writeText(output).then(() => showToast('Copied to clipboard'));
    }
  }

  // --- Route definitions ---
  const routes = {
    '/': renderDashboard,
    '/blog': renderBlogGenerator,
    '/social': renderSocialGenerator,
    '/video-script': renderVideoScriptGenerator,
    '/lead-magnet': renderLeadMagnetGenerator,
    '/email': renderEmailGenerator,
    '/seo': renderSeoOptimizer,
    '/image': renderImageGenerator,
    '/settings': renderSettings,
  };

  const pageTitles = {
    '/': 'Dashboard',
    '/blog': 'Blog Generator',
    '/social': 'Social Media',
    '/video-script': 'Video Scripts',
    '/lead-magnet': 'Lead Magnets',
    '/email': 'Email Campaigns',
    '/seo': 'SEO Optimizer',
    '/image': 'Image Generator',
    '/settings': 'Settings',
  };

  // --- Router ---
  function navigate(route) {
    currentRoute = route;
    document.getElementById('page-title').textContent = pageTitles[route] || 'Dashboard';

    // Update active nav
    document.querySelectorAll('#sidebar-nav a, #settings-link').forEach(a => {
      a.classList.toggle('active', a.dataset.route === route);
    });

    const renderer = routes[route] || renderDashboard;
    renderer();
  }

  // Listen for hash changes
  window.addEventListener('hashchange', () => {
    const route = window.location.hash.slice(1) || '/';
    navigate(route);
  });

  // --- Generator helper: render form + output layout ---
  function renderGeneratorPage(opts) {
    const { route, formTitle, formIcon, fields, endpoint, buildPayload, outputTitle } = opts;
    const content = document.getElementById('page-content');

    const cached = generatedOutputs[route];

    content.innerHTML = `
      <div class="generator-layout">
        <div class="generator-form">
          <div class="form-title">${formIcon} ${formTitle}</div>
          <div class="provider-select">
            <div class="provider-opt selected" data-provider="openai">OpenAI</div>
            <div class="provider-opt" data-provider="anthropic">Anthropic</div>
          </div>
          <form id="gen-form">
            ${fields.map(f => renderField(f)).join('')}
            <button type="submit" class="btn btn-primary" id="gen-btn" style="width:100%;margin-top:8px;">
              Generate Content
            </button>
          </form>
        </div>
        <div class="generator-output" id="gen-output">
          <div class="output-title">
            <span>${outputTitle || 'Output'}</span>
            ${cached ? '<button class="btn-copy" onclick="window.__copyOutput()">Copy</button>' : ''}
          </div>
          ${cached
            ? `<div class="output-content">${md(cached)}</div>
               <div class="output-meta"><span class="provider-badge">${generatedOutputs[route + '_provider'] || 'AI'}</span> Generated content</div>`
            : `<div class="output-empty">
                <div class="empty-icon">&#128196;</div>
                <div>Generated content will appear here</div>
                <div style="font-size:12px;">Configure your API keys in Settings to get started</div>
              </div>`
          }
        </div>
      </div>
    `;

    // Provider selector
    let selectedProvider = 'openai';
    content.querySelectorAll('.provider-opt').forEach(opt => {
      opt.addEventListener('click', () => {
        content.querySelectorAll('.provider-opt').forEach(o => o.classList.remove('selected'));
        opt.classList.add('selected');
        selectedProvider = opt.dataset.provider;
      });
    });

    // Form submit
    const form = document.getElementById('gen-form');
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const btn = document.getElementById('gen-btn');
      const outputDiv = document.getElementById('gen-output');

      btn.disabled = true;
      btn.innerHTML = '<div class="spinner"></div> Generating...';
      outputDiv.innerHTML = `
        <div class="output-title"><span>${outputTitle || 'Output'}</span></div>
        <div class="generating-state">
          <div class="spinner"></div>
          <div>Generating content...</div>
        </div>
      `;

      try {
        const payload = buildPayload(form, selectedProvider);
        const result = await apiPost(endpoint, payload);

        if (result.error) throw new Error(result.error);

        generatedOutputs[route] = result.content || result.image || '';
        generatedOutputs[route + '_provider'] = result.provider || 'AI';

        if (result.image) {
          outputDiv.innerHTML = `
            <div class="output-title"><span>${outputTitle || 'Output'}</span></div>
            <div class="image-output"><img src="${result.image}" alt="Generated image"></div>
            <div class="output-meta"><span class="provider-badge">${result.provider}</span> Generated image</div>
          `;
        } else {
          outputDiv.innerHTML = `
            <div class="output-title">
              <span>${outputTitle || 'Output'}</span>
              <button class="btn-copy" onclick="window.__copyOutput()">Copy</button>
            </div>
            <div class="output-content">${md(result.content)}</div>
            <div class="output-meta"><span class="provider-badge">${result.provider}</span> Generated content</div>
          `;
        }
        showToast('Content generated successfully');
      } catch (err) {
        outputDiv.innerHTML = `
          <div class="output-title"><span>${outputTitle || 'Output'}</span></div>
          <div class="output-empty">
            <div class="empty-icon">&#9888;</div>
            <div style="color:#ef4444;">${err.message}</div>
          </div>
        `;
        showToast(err.message, 'error');
      }

      btn.disabled = false;
      btn.innerHTML = 'Generate Content';
    });

    window.__copyOutput = () => copyOutput(route);
  }

  function renderField(f) {
    if (f.type === 'textarea') {
      return `<div class="form-group">
        <label>${f.label}</label>
        <textarea name="${f.name}" placeholder="${f.placeholder || ''}" rows="${f.rows || 3}" ${f.required ? 'required' : ''}></textarea>
      </div>`;
    }
    if (f.type === 'select') {
      return `<div class="form-group">
        <label>${f.label}</label>
        <select name="${f.name}">
          ${f.options.map(o => `<option value="${o.value}">${o.label}</option>`).join('')}
        </select>
      </div>`;
    }
    if (f.type === 'row') {
      return `<div class="form-row">${f.fields.map(renderField).join('')}</div>`;
    }
    if (f.type === 'checkbox') {
      return `<div class="form-group" style="display:flex;align-items:center;gap:8px;">
        <input type="checkbox" name="${f.name}" id="chk-${f.name}" ${f.checked ? 'checked' : ''} style="width:auto;">
        <label for="chk-${f.name}" style="margin:0;">${f.label}</label>
      </div>`;
    }
    return `<div class="form-group">
      <label>${f.label}</label>
      <input type="${f.type || 'text'}" name="${f.name}" placeholder="${f.placeholder || ''}" ${f.required ? 'required' : ''}>
    </div>`;
  }

  // --- Page Renderers ---

  function renderDashboard() {
    const content = document.getElementById('page-content');
    content.innerHTML = `
      <div class="hero-banner">
        <h2>Welcome to the Content Engine</h2>
        <p>Generate blog posts, social media content, video scripts, lead magnets, email campaigns, and more — all powered by AI. Configure your API keys in Settings to get started.</p>
      </div>
      <div class="dashboard-grid">
        <div class="dashboard-card" onclick="window.location.hash='#/blog'">
          <div class="card-icon card-icon-purple">&#9997;</div>
          <h3>Blog Generator</h3>
          <p>Create SEO-optimized blog posts with engaging headlines and structured content.</p>
        </div>
        <div class="dashboard-card" onclick="window.location.hash='#/social'">
          <div class="card-icon card-icon-blue">&#128172;</div>
          <h3>Social Media</h3>
          <p>Generate platform-optimized posts for LinkedIn, Twitter, Instagram, and more.</p>
        </div>
        <div class="dashboard-card" onclick="window.location.hash='#/video-script'">
          <div class="card-icon card-icon-pink">&#127909;</div>
          <h3>Video Scripts</h3>
          <p>Write professional video scripts with scene directions and timing cues.</p>
        </div>
        <div class="dashboard-card" onclick="window.location.hash='#/lead-magnet'">
          <div class="card-icon card-icon-green">&#127919;</div>
          <h3>Lead Magnets</h3>
          <p>Create compelling checklists, guides, and resources to capture leads.</p>
        </div>
        <div class="dashboard-card" onclick="window.location.hash='#/email'">
          <div class="card-icon card-icon-amber">&#9993;</div>
          <h3>Email Campaigns</h3>
          <p>Build complete email sequences for nurturing, onboarding, and conversions.</p>
        </div>
        <div class="dashboard-card" onclick="window.location.hash='#/seo'">
          <div class="card-icon card-icon-indigo">&#128269;</div>
          <h3>SEO Optimizer</h3>
          <p>Analyze and optimize your content for search engine visibility.</p>
        </div>
        <div class="dashboard-card" onclick="window.location.hash='#/image'">
          <div class="card-icon card-icon-pink">&#127912;</div>
          <h3>Image Generator</h3>
          <p>Generate AI images and optimized prompts for marketing visuals.</p>
        </div>
        <div class="dashboard-card" onclick="window.location.hash='#/settings'">
          <div class="card-icon card-icon-purple">&#9881;</div>
          <h3>Settings</h3>
          <p>Configure API keys for OpenAI, Anthropic, Stability AI, and ElevenLabs.</p>
        </div>
      </div>
    `;
  }

  function renderBlogGenerator() {
    renderGeneratorPage({
      route: '/blog',
      formTitle: 'Blog Post Generator',
      formIcon: '&#9997;',
      outputTitle: 'Generated Blog Post',
      endpoint: '/api/generate/blog',
      fields: [
        { label: 'Topic / Title', name: 'topic', placeholder: 'e.g. How to build a SaaS MVP in 30 days', required: true },
        {
          type: 'row', fields: [
            { label: 'Tone', name: 'tone', type: 'select', options: [
              { value: 'professional', label: 'Professional' },
              { value: 'casual', label: 'Casual' },
              { value: 'technical', label: 'Technical' },
              { value: 'conversational', label: 'Conversational' },
              { value: 'authoritative', label: 'Authoritative' },
            ]},
            { label: 'Length', name: 'length', type: 'select', options: [
              { value: 'short (500 words)', label: 'Short (~500 words)' },
              { value: 'medium (1000 words)', label: 'Medium (~1000 words)' },
              { value: 'long (2000 words)', label: 'Long (~2000 words)' },
            ]},
          ]
        },
        { label: 'Target Keywords (comma-separated)', name: 'keywords', placeholder: 'e.g. SaaS, MVP, startup, software marketplace' },
      ],
      buildPayload: (form, provider) => ({
        topic: form.topic.value,
        tone: form.tone.value,
        length: form.length.value,
        keywords: form.keywords.value,
        provider,
      }),
    });
  }

  function renderSocialGenerator() {
    renderGeneratorPage({
      route: '/social',
      formTitle: 'Social Media Post Generator',
      formIcon: '&#128172;',
      outputTitle: 'Generated Social Post',
      endpoint: '/api/generate/social',
      fields: [
        { label: 'Topic / Message', name: 'topic', type: 'textarea', placeholder: 'What do you want to post about?', required: true },
        {
          type: 'row', fields: [
            { label: 'Platform', name: 'platform', type: 'select', options: [
              { value: 'LinkedIn', label: 'LinkedIn' },
              { value: 'Twitter/X', label: 'Twitter / X' },
              { value: 'Instagram', label: 'Instagram' },
              { value: 'Facebook', label: 'Facebook' },
              { value: 'TikTok', label: 'TikTok' },
            ]},
            { label: 'Tone', name: 'tone', type: 'select', options: [
              { value: 'engaging', label: 'Engaging' },
              { value: 'professional', label: 'Professional' },
              { value: 'humorous', label: 'Humorous' },
              { value: 'inspirational', label: 'Inspirational' },
              { value: 'educational', label: 'Educational' },
            ]},
          ]
        },
        { label: 'Include Hashtags', name: 'includeHashtags', type: 'checkbox', checked: true },
      ],
      buildPayload: (form, provider) => ({
        topic: form.topic.value,
        platform: form.platform.value,
        tone: form.tone.value,
        includeHashtags: form.querySelector('[name="includeHashtags"]').checked,
        provider,
      }),
    });
  }

  function renderVideoScriptGenerator() {
    renderGeneratorPage({
      route: '/video-script',
      formTitle: 'Video Script Generator',
      formIcon: '&#127909;',
      outputTitle: 'Generated Video Script',
      endpoint: '/api/generate/video-script',
      fields: [
        { label: 'Video Topic', name: 'topic', placeholder: 'e.g. DiscoverMake product walkthrough', required: true },
        {
          type: 'row', fields: [
            { label: 'Duration', name: 'duration', type: 'select', options: [
              { value: '15-second', label: '15 seconds' },
              { value: '30-second', label: '30 seconds' },
              { value: '60-second', label: '60 seconds' },
              { value: '2-minute', label: '2 minutes' },
              { value: '5-minute', label: '5 minutes' },
            ]},
            { label: 'Style', name: 'style', type: 'select', options: [
              { value: 'explainer', label: 'Explainer' },
              { value: 'product-demo', label: 'Product Demo' },
              { value: 'testimonial', label: 'Testimonial' },
              { value: 'tutorial', label: 'Tutorial' },
              { value: 'promotional', label: 'Promotional' },
            ]},
          ]
        },
        { label: 'Target Audience', name: 'audience', placeholder: 'e.g. Startup founders, CTOs, developers' },
      ],
      buildPayload: (form, provider) => ({
        topic: form.topic.value,
        duration: form.duration.value,
        style: form.style.value,
        audience: form.audience.value,
        provider,
      }),
    });
  }

  function renderLeadMagnetGenerator() {
    renderGeneratorPage({
      route: '/lead-magnet',
      formTitle: 'Lead Magnet Generator',
      formIcon: '&#127919;',
      outputTitle: 'Generated Lead Magnet',
      endpoint: '/api/generate/lead-magnet',
      fields: [
        { label: 'Topic', name: 'topic', placeholder: 'e.g. The Ultimate Guide to Building Your First SaaS Product', required: true },
        {
          type: 'row', fields: [
            { label: 'Type', name: 'type', type: 'select', options: [
              { value: 'checklist', label: 'Checklist' },
              { value: 'ebook outline', label: 'eBook Outline' },
              { value: 'cheat sheet', label: 'Cheat Sheet' },
              { value: 'template', label: 'Template' },
              { value: 'mini course outline', label: 'Mini Course' },
              { value: 'toolkit', label: 'Toolkit / Resource List' },
            ]},
            { label: 'Audience', name: 'audience', type: 'select', options: [
              { value: 'startup founders', label: 'Startup Founders' },
              { value: 'developers', label: 'Developers' },
              { value: 'marketers', label: 'Marketers' },
              { value: 'small business owners', label: 'Small Business Owners' },
              { value: 'enterprise teams', label: 'Enterprise Teams' },
            ]},
          ]
        },
        { label: 'Value Proposition', name: 'valueProposition', type: 'textarea', placeholder: 'What value will this provide? e.g. Save 100+ hours on software development', rows: 2 },
      ],
      buildPayload: (form, provider) => ({
        topic: form.topic.value,
        type: form.type.value,
        audience: form.audience.value,
        valueProposition: form.valueProposition.value,
        provider,
      }),
    });
  }

  function renderEmailGenerator() {
    renderGeneratorPage({
      route: '/email',
      formTitle: 'Email Campaign Generator',
      formIcon: '&#9993;',
      outputTitle: 'Generated Email Sequence',
      endpoint: '/api/generate/email',
      fields: [
        { label: 'Subject / Theme', name: 'subject', placeholder: 'e.g. Welcome new users to DiscoverMake', required: true },
        {
          type: 'row', fields: [
            { label: 'Campaign Type', name: 'campaignType', type: 'select', options: [
              { value: 'welcome', label: 'Welcome / Onboarding' },
              { value: 'nurture', label: 'Nurture Sequence' },
              { value: 'promotional', label: 'Promotional' },
              { value: 're-engagement', label: 'Re-engagement' },
              { value: 'product-launch', label: 'Product Launch' },
            ]},
            { label: 'Number of Emails', name: 'numEmails', type: 'select', options: [
              { value: '3', label: '3 emails' },
              { value: '5', label: '5 emails' },
              { value: '7', label: '7 emails' },
            ]},
          ]
        },
        { label: 'Target Audience', name: 'audience', placeholder: 'e.g. New trial users' },
        { label: 'Goal', name: 'goal', placeholder: 'e.g. Convert free trial to paid subscription' },
      ],
      buildPayload: (form, provider) => ({
        subject: form.subject.value,
        campaignType: form.campaignType.value,
        numEmails: form.numEmails.value,
        audience: form.audience.value,
        goal: form.goal.value,
        provider,
      }),
    });
  }

  function renderSeoOptimizer() {
    renderGeneratorPage({
      route: '/seo',
      formTitle: 'SEO Content Optimizer',
      formIcon: '&#128269;',
      outputTitle: 'SEO Analysis & Optimized Content',
      endpoint: '/api/generate/seo',
      fields: [
        { label: 'Target Keywords', name: 'targetKeywords', placeholder: 'e.g. software marketplace, app templates, hire developers', required: true },
        { label: 'Content Type', name: 'contentType', type: 'select', options: [
          { value: 'blog post', label: 'Blog Post' },
          { value: 'landing page', label: 'Landing Page' },
          { value: 'product page', label: 'Product Page' },
          { value: 'about page', label: 'About Page' },
        ]},
        { label: 'Content to Optimize (or leave blank to generate new)', name: 'content', type: 'textarea', placeholder: 'Paste your existing content here, or leave empty to generate from scratch...', rows: 5 },
        { label: 'URL (optional)', name: 'url', placeholder: 'https://discovermake.com/...' },
      ],
      buildPayload: (form, provider) => ({
        targetKeywords: form.targetKeywords.value,
        contentType: form.contentType.value,
        content: form.content.value,
        url: form.url.value,
        provider,
      }),
    });
  }

  function renderImageGenerator() {
    const content = document.getElementById('page-content');
    const cachedPrompt = generatedOutputs['/image-prompt'];
    const cachedImage = generatedOutputs['/image'];

    content.innerHTML = `
      <div class="generator-layout">
        <div class="generator-form">
          <div class="form-title">&#127912; Image Generator</div>

          <!-- Tabs -->
          <div class="provider-select" id="img-tabs">
            <div class="provider-opt selected" data-tab="prompt">AI Prompt Builder</div>
            <div class="provider-opt" data-tab="generate">Generate Image</div>
          </div>

          <!-- Tab: Prompt Builder -->
          <form id="prompt-form">
            <div class="form-group">
              <label>Image Description</label>
              <textarea name="description" placeholder="Describe the image you want..." rows="3" required></textarea>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label>Style</label>
                <select name="style">
                  <option value="modern, professional">Modern Professional</option>
                  <option value="minimalist, clean">Minimalist</option>
                  <option value="vibrant, colorful">Vibrant & Colorful</option>
                  <option value="photorealistic">Photorealistic</option>
                  <option value="illustration, flat design">Illustration</option>
                  <option value="3D render">3D Render</option>
                </select>
              </div>
              <div class="form-group">
                <label>Purpose</label>
                <select name="purpose">
                  <option value="marketing material">Marketing</option>
                  <option value="social media post">Social Media</option>
                  <option value="website hero image">Website Hero</option>
                  <option value="blog header">Blog Header</option>
                  <option value="product mockup">Product Mockup</option>
                </select>
              </div>
            </div>
            <div class="provider-select">
              <div class="provider-opt selected" data-provider="openai" id="prompt-prov-openai">OpenAI</div>
              <div class="provider-opt" data-provider="anthropic" id="prompt-prov-anthropic">Anthropic</div>
            </div>
            <button type="submit" class="btn btn-primary" id="prompt-btn" style="width:100%;">Generate Prompt</button>
          </form>

          <!-- Tab: Image Generation (hidden by default) -->
          <form id="image-form" style="display:none;">
            <div class="form-group">
              <label>Image Prompt</label>
              <textarea name="prompt" placeholder="Enter a detailed prompt for image generation..." rows="4" required></textarea>
            </div>
            <div class="form-group">
              <label>Negative Prompt (optional)</label>
              <input type="text" name="negativePrompt" placeholder="e.g. blurry, low quality, text, watermark">
            </div>
            <div class="form-row">
              <div class="form-group">
                <label>Width</label>
                <select name="width">
                  <option value="1024">1024px</option>
                  <option value="768">768px</option>
                  <option value="512">512px</option>
                </select>
              </div>
              <div class="form-group">
                <label>Height</label>
                <select name="height">
                  <option value="1024">1024px</option>
                  <option value="768">768px</option>
                  <option value="512">512px</option>
                </select>
              </div>
            </div>
            <button type="submit" class="btn btn-primary" id="image-btn" style="width:100%;">Generate Image</button>
          </form>
        </div>
        <div class="generator-output" id="gen-output">
          <div class="output-title"><span>Output</span></div>
          ${cachedPrompt
            ? `<div class="output-content">${md(cachedPrompt)}</div>`
            : cachedImage
              ? `<div class="image-output"><img src="${cachedImage}" alt="Generated"></div>`
              : `<div class="output-empty">
                  <div class="empty-icon">&#127912;</div>
                  <div>Build AI image prompts or generate images directly</div>
                  <div style="font-size:12px;">Prompt Builder uses OpenAI/Anthropic. Image Generation uses Stability AI.</div>
                </div>`
          }
        </div>
      </div>
    `;

    // Tab switching
    let activeTab = 'prompt';
    let promptProvider = 'openai';

    document.querySelectorAll('#img-tabs .provider-opt').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('#img-tabs .provider-opt').forEach(t => t.classList.remove('selected'));
        tab.classList.add('selected');
        activeTab = tab.dataset.tab;
        document.getElementById('prompt-form').style.display = activeTab === 'prompt' ? '' : 'none';
        document.getElementById('image-form').style.display = activeTab === 'generate' ? '' : 'none';
      });
    });

    // Prompt provider selector
    ['prompt-prov-openai', 'prompt-prov-anthropic'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.addEventListener('click', () => {
        document.getElementById('prompt-prov-openai').classList.remove('selected');
        document.getElementById('prompt-prov-anthropic').classList.remove('selected');
        el.classList.add('selected');
        promptProvider = el.dataset.provider;
      });
    });

    // Prompt form
    document.getElementById('prompt-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const btn = document.getElementById('prompt-btn');
      const out = document.getElementById('gen-output');
      btn.disabled = true;
      btn.innerHTML = '<div class="spinner"></div> Generating...';
      out.innerHTML = '<div class="output-title"><span>Output</span></div><div class="generating-state"><div class="spinner"></div><div>Building image prompt...</div></div>';

      try {
        const form = e.target;
        const result = await apiPost('/api/generate/image-prompt', {
          description: form.description.value,
          style: form.style.value,
          purpose: form.purpose.value,
          provider: promptProvider,
        });
        if (result.error) throw new Error(result.error);
        generatedOutputs['/image-prompt'] = result.content;
        out.innerHTML = `
          <div class="output-title"><span>Generated Prompts</span><button class="btn-copy" onclick="navigator.clipboard.writeText(document.querySelector('.output-content').innerText).then(()=>window.__toast('Copied'))">Copy</button></div>
          <div class="output-content">${md(result.content)}</div>
          <div class="output-meta"><span class="provider-badge">${result.provider}</span> Prompt engineering</div>
        `;
        showToast('Prompts generated');
      } catch (err) {
        out.innerHTML = `<div class="output-title"><span>Output</span></div><div class="output-empty"><div class="empty-icon">&#9888;</div><div style="color:#ef4444;">${err.message}</div></div>`;
        showToast(err.message, 'error');
      }
      btn.disabled = false;
      btn.innerHTML = 'Generate Prompt';
    });

    // Image form
    document.getElementById('image-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const btn = document.getElementById('image-btn');
      const out = document.getElementById('gen-output');
      btn.disabled = true;
      btn.innerHTML = '<div class="spinner"></div> Generating...';
      out.innerHTML = '<div class="output-title"><span>Output</span></div><div class="generating-state"><div class="spinner"></div><div>Generating image...</div></div>';

      try {
        const form = e.target;
        const result = await apiPost('/api/generate/image', {
          prompt: form.prompt.value,
          negativePrompt: form.negativePrompt.value,
          width: parseInt(form.width.value),
          height: parseInt(form.height.value),
        });
        if (result.error) throw new Error(result.error);
        generatedOutputs['/image'] = result.image;
        out.innerHTML = `
          <div class="output-title"><span>Generated Image</span></div>
          <div class="image-output"><img src="${result.image}" alt="Generated image"></div>
          <div class="output-meta"><span class="provider-badge">${result.provider}</span> AI-generated image</div>
        `;
        showToast('Image generated');
      } catch (err) {
        out.innerHTML = `<div class="output-title"><span>Output</span></div><div class="output-empty"><div class="empty-icon">&#9888;</div><div style="color:#ef4444;">${err.message}</div></div>`;
        showToast(err.message, 'error');
      }
      btn.disabled = false;
      btn.innerHTML = 'Generate Image';
    });

    window.__toast = showToast;
  }

  function renderSettings() {
    const content = document.getElementById('page-content');
    content.innerHTML = `
      <div class="hero-banner" style="margin-bottom:24px;">
        <h2>API Key Settings</h2>
        <p>Configure your API keys to power the content engine. Keys are stored locally on the server and never sent to third parties.</p>
      </div>
      <div class="settings-grid" id="settings-grid">
        <div class="settings-card" data-provider="openai">
          <div class="provider-header">
            <div class="provider-icon card-icon-green" style="font-size:20px;">&#9679;</div>
            <div>
              <div class="provider-name">OpenAI</div>
              <div class="provider-desc">GPT-4o for text generation</div>
            </div>
          </div>
          <div class="key-status missing" id="status-openai">
            <span>&#9888;</span> Not configured
          </div>
          <div class="key-input-row">
            <input type="password" placeholder="sk-..." id="key-openai">
            <button class="btn btn-primary btn-sm" onclick="saveKey('openai')">Save</button>
            <button class="btn btn-danger btn-sm" onclick="removeKey('openai')">Remove</button>
          </div>
        </div>

        <div class="settings-card" data-provider="anthropic">
          <div class="provider-header">
            <div class="provider-icon card-icon-purple" style="font-size:20px;">&#9679;</div>
            <div>
              <div class="provider-name">Anthropic</div>
              <div class="provider-desc">Claude for text generation</div>
            </div>
          </div>
          <div class="key-status missing" id="status-anthropic">
            <span>&#9888;</span> Not configured
          </div>
          <div class="key-input-row">
            <input type="password" placeholder="sk-ant-..." id="key-anthropic">
            <button class="btn btn-primary btn-sm" onclick="saveKey('anthropic')">Save</button>
            <button class="btn btn-danger btn-sm" onclick="removeKey('anthropic')">Remove</button>
          </div>
        </div>

        <div class="settings-card" data-provider="stability">
          <div class="provider-header">
            <div class="provider-icon card-icon-blue" style="font-size:20px;">&#9679;</div>
            <div>
              <div class="provider-name">Stability AI</div>
              <div class="provider-desc">SDXL for image generation</div>
            </div>
          </div>
          <div class="key-status missing" id="status-stability">
            <span>&#9888;</span> Not configured
          </div>
          <div class="key-input-row">
            <input type="password" placeholder="sk-..." id="key-stability">
            <button class="btn btn-primary btn-sm" onclick="saveKey('stability')">Save</button>
            <button class="btn btn-danger btn-sm" onclick="removeKey('stability')">Remove</button>
          </div>
        </div>

        <div class="settings-card" data-provider="elevenlabs">
          <div class="provider-header">
            <div class="provider-icon card-icon-amber" style="font-size:20px;">&#9679;</div>
            <div>
              <div class="provider-name">ElevenLabs</div>
              <div class="provider-desc">Voice & audio generation</div>
            </div>
          </div>
          <div class="key-status missing" id="status-elevenlabs">
            <span>&#9888;</span> Not configured
          </div>
          <div class="key-input-row">
            <input type="password" placeholder="..." id="key-elevenlabs">
            <button class="btn btn-primary btn-sm" onclick="saveKey('elevenlabs')">Save</button>
            <button class="btn btn-danger btn-sm" onclick="removeKey('elevenlabs')">Remove</button>
          </div>
        </div>
      </div>

      <div class="settings-info">
        <h3>How API keys are used</h3>
        <ul>
          <li>&#128274; Keys are stored in a local server file (.settings.json) and never leave your server</li>
          <li>&#9889; OpenAI or Anthropic keys power: Blog, Social, Video Script, Lead Magnet, Email, and SEO tools</li>
          <li>&#127912; Stability AI key powers the Image Generator</li>
          <li>&#127908; ElevenLabs key is reserved for future voice/audio features</li>
          <li>&#128260; If both OpenAI and Anthropic keys are configured, you can switch between them per request</li>
        </ul>
      </div>
    `;

    // Load current status
    loadSettingsStatus();

    // Expose functions to window for onclick handlers
    window.saveKey = async (provider) => {
      const input = document.getElementById(`key-${provider}`);
      const key = input.value.trim();
      if (!key) { showToast('Please enter a key', 'error'); return; }
      try {
        const result = await apiPost('/api/settings', { [provider]: key });
        if (result.success) {
          showToast(`${provider} key saved`);
          input.value = '';
          await loadSettingsStatus();
          await refreshApiStatus();
        }
      } catch (err) {
        showToast('Failed to save key', 'error');
      }
    };

    window.removeKey = async (provider) => {
      try {
        const result = await apiDelete(`/api/settings/${provider}`);
        if (result.success) {
          showToast(`${provider} key removed`);
          await loadSettingsStatus();
          await refreshApiStatus();
        }
      } catch (err) {
        showToast('Failed to remove key', 'error');
      }
    };
  }

  async function loadSettingsStatus() {
    try {
      const data = await apiGet('/api/settings');
      ['openai', 'anthropic', 'stability', 'elevenlabs'].forEach(provider => {
        const el = document.getElementById(`status-${provider}`);
        if (!el) return;
        const has = data[`has${provider.charAt(0).toUpperCase() + provider.slice(1)}`];
        if (has) {
          el.className = 'key-status configured';
          el.innerHTML = `<span>&#10003;</span> Configured (${data[provider]})`;
        } else {
          el.className = 'key-status missing';
          el.innerHTML = `<span>&#9888;</span> Not configured`;
        }
      });
    } catch (_) {}
  }

  // --- Init ---
  async function init() {
    await refreshApiStatus();
    const route = window.location.hash.slice(1) || '/';
    navigate(route);
  }

  init();
})();
