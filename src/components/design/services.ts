import type { ComponentType } from "react";
import { AdsPage } from "./Ads";
import { AIPage } from "./AI";
import { ContentPage } from "./Content";
import { EmailPage } from "./Email";
import { GraphicPage } from "./Graphic";
import { LogoDesignPage } from "./LogoDesign";
import { SEOPage } from "./SEO";
import { SocialAdsPage } from "./SocialAds";
import { SocialPage } from "./Social";
import { StrategyPage } from "./Strategy";
import { UIUXPage } from "./UIUX";
import { WebsitesPage } from "./Websites";

/** Service slugs that have a page from the design export. App development has its own route. */
export const DESIGNED_SERVICES: Record<string, ComponentType> = {
  "website-design-development": WebsitesPage,
  "ui-ux-design": UIUXPage,
  "ai-services": AIPage,
  consultancy: StrategyPage,
  "search-engine-marketing": AdsPage,
  "search-engine-optimization": SEOPage,
  "graphic-designing": GraphicPage,
  "logo-design": LogoDesignPage,
  "content-writing": ContentPage,
  "social-media-management": SocialPage,
  "social-media-marketing": SocialAdsPage,
  "email-marketing": EmailPage,
};
