import React from "react";
import { Composition } from "remotion";
import { ProductDemo } from "./videos/ProductDemo";
import { OnboardingFlow } from "./videos/OnboardingFlow";
import { LeadMagnetTeaser } from "./videos/LeadMagnetTeaser";
import { LeadMagnetOffer } from "./videos/LeadMagnetOffer";
import { HeroBackground } from "./videos/HeroBackground";
import { LinkedInPromo } from "./videos/LinkedInPromo";
import { MarketingExplainer } from "./videos/MarketingExplainer";
import { BugBountyShowcase } from "./videos/BugBountyShowcase";
import { MarketplaceDemo } from "./videos/MarketplaceDemo";
import { MultilingualSwap } from "./videos/MultilingualSwap";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* Video 1: Product Demo (40-45s) */}
      <Composition
        id="ProductDemo"
        component={ProductDemo}
        durationInFrames={1200}
        fps={30}
        width={1920}
        height={1080}
      />

      {/* Video 2: User Journey Onboarding Flow (30s) */}
      <Composition
        id="OnboardingFlow"
        component={OnboardingFlow}
        durationInFrames={900}
        fps={30}
        width={1920}
        height={1080}
      />

      {/* Video 3: Lead Magnet Educational Teaser (20s) */}
      <Composition
        id="LeadMagnetTeaser"
        component={LeadMagnetTeaser}
        durationInFrames={600}
        fps={30}
        width={1920}
        height={1080}
      />

      {/* Video 4: Lead Magnet Offer Highlight (15s, square) */}
      <Composition
        id="LeadMagnetOffer"
        component={LeadMagnetOffer}
        durationInFrames={450}
        fps={30}
        width={1080}
        height={1080}
      />

      {/* Video 5: Hero Page Background Loop (15s) */}
      <Composition
        id="HeroBackground"
        component={HeroBackground}
        durationInFrames={450}
        fps={30}
        width={1920}
        height={1080}
      />

      {/* Video 6: LinkedIn Targeted Promo (30s, square) */}
      <Composition
        id="LinkedInPromo"
        component={LinkedInPromo}
        durationInFrames={900}
        fps={30}
        width={1080}
        height={1080}
      />

      {/* Video 7: Marketing Explainer (60s) */}
      <Composition
        id="MarketingExplainer"
        component={MarketingExplainer}
        durationInFrames={1800}
        fps={30}
        width={1920}
        height={1080}
      />

      {/* Video 8: Bug Bounty Showcase (30s) */}
      <Composition
        id="BugBountyShowcase"
        component={BugBountyShowcase}
        durationInFrames={900}
        fps={30}
        width={1920}
        height={1080}
      />

      {/* Video 9: Marketplace Demo (45s) */}
      <Composition
        id="MarketplaceDemo"
        component={MarketplaceDemo}
        durationInFrames={1350}
        fps={30}
        width={1920}
        height={1080}
      />

      {/* Video 10: Multilingual Interface Swap (20s) */}
      <Composition
        id="MultilingualSwap"
        component={MultilingualSwap}
        durationInFrames={600}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
