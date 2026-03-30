import type { EmailChrome } from "../types";

/**
 * Sample branding/env used by the react-email preview server (`pnpm dev`).
 * Real sends build `chrome` from the caller's branding + env via `resolveChrome`.
 */
export const previewChrome: EmailChrome = {
  logoUrl: "https://d1vc0q3r9a4nkh.cloudfront.net/kinpal.png",
  baseUrl: "https://app.kinpal.com",
  domain: "app.kinpal.com",
  shareUrl: "https://kinpal.com",
  shareDomain: "kinpal.com",
  supportEmail: "support@kinpal.com",
  appName: "Kinpal",
  primaryColor: "#4f46e5",
  hideAttribution: false,
};
