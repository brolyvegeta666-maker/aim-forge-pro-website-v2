/**
 * Privacy Policy Content for AIM FORGE PRO
 *
 * Verification status against this repository:
 * - Website practices (no frontend analytics/ads/cookies, Google Fonts, GitHub Releases APK download,
 *   mailto support link, and support email `support.aimforgepro@gmail.com`) are verified from project files.
 * - Android APK internals (`AndroidManifest.xml` permissions, APK data handling, third-party SDKs)
 *   are NOT present in this web repository and remain marked `[CONFIRM BEFORE PUBLICATION]` until
 *   verified against your Android project source code.
 */

import { SITE_CONFIG } from '../config/siteConfig';

export interface PrivacyPolicySection {
  id: string;
  heading: string;
  needsConfirmation: boolean;
  paragraphs: string[];
  bullets?: string[];
}

export const PRIVACY_POLICY_META = {
  title: 'Privacy Policy',
  effectiveDate: 'December 11, 2026',
  verificationBanner:
    'Website disclosures below reflect the verified web codebase. Items marked "Confirm before publication" relate to Android APK source internals or Cloudflare hosting settings that are not part of this web repository and should be verified before public launch.',
} as const;

export const PRIVACY_POLICY_SECTIONS: PrivacyPolicySection[] = [
  {
    id: 'overview',
    heading: '1. Overview & Scope',
    needsConfirmation: true,
    paragraphs: [
      'This Privacy Policy explains how AIM FORGE PRO handles information when you visit this website or use the AIM FORGE PRO Android companion application.',
      'We aim to describe our practices plainly and accurately without exaggerated claims. AIM FORGE PRO is an independent Android gaming utility and is not affiliated with or endorsed by Garena, Free Fire, or Free Fire MAX.',
      '[CONFIRM BEFORE PUBLICATION]: Confirm your developer or legal entity name and governing country/jurisdiction before publishing.',
    ],
  },
  {
    id: 'website-data',
    heading: '2. Website Information & Tracking',
    needsConfirmation: false,
    paragraphs: [
      'This website is a static informational site built to explain AIM FORGE PRO features, device optimization guidance, and direct Android APK installation.',
      'Based on the website source code, this site does not require accounts or sign-ins, does not place advertising or behavioral tracking cookies, does not embed frontend analytics or ad SDKs, and does not transmit or store contact form inputs on a backend server. When you use the Contact Us form, your message opens directly in your own email application.',
    ],
    bullets: [
      'No website user accounts, passwords, or profile databases.',
      'No frontend advertising scripts or third-party tracking cookies.',
      'Contact messages are composed locally and sent through your email client to support.aimforgepro@gmail.com.',
    ],
  },
  {
    id: 'app-device-data',
    heading: '3. Android App Device Information & Data Handling',
    needsConfirmation: true,
    paragraphs: [
      'AIM FORGE PRO is designed to display battery percentage, device temperature, and device-specific optimization guidance for Free Fire India and Free Fire MAX.',
      'To provide these features, the Android application reads device status information made available by the Android operating system.',
      '[CONFIRM BEFORE PUBLICATION]: Verify from the Android APK source code whether all battery, temperature, and device-model readings remain strictly on-device, and confirm whether the APK collects, stores, or transmits any personal data, device identifiers, diagnostics, or crash logs.',
    ],
  },
  {
    id: 'permissions',
    heading: '4. Android Permissions',
    needsConfirmation: true,
    paragraphs: [
      'AIM FORGE PRO uses Android permissions only as needed for the features you choose to enable. In particular, the optional Gaming Sidebar requires Android’s "Display over other apps" (SYSTEM_ALERT_WINDOW) permission so the sidebar overlay can appear while you play.',
      'You can review or revoke app permissions at any time inside your Android device settings.',
      '[CONFIRM BEFORE PUBLICATION]: Inspect your release AndroidManifest.xml and list every final permission requested by AIM-FORGE-PRO-v1.0.apk along with its exact purpose.',
    ],
  },
  {
    id: 'third-party-services',
    heading: '5. Third-Party Services, Downloads & Hosting',
    needsConfirmation: true,
    paragraphs: [
      'When you browse this website or download the APK, your browser connects to a small set of external services needed to deliver fonts and the installation package:',
    ],
    bullets: [
      'Google Fonts: Used by this website to load web typography (Outfit, Plus Jakarta Sans, and JetBrains Mono). Your browser requests font files directly from Google servers.',
      'GitHub Releases: Clicking Download APK fetches AIM-FORGE-PRO-v1.0.apk directly from our GitHub Releases distribution link, subject to GitHub’s standard download handling and privacy policy.',
      '[CONFIRM BEFORE PUBLICATION]: Confirm whether Cloudflare Pages access logs or Cloudflare Web Analytics will be enabled on your live deployment.',
      '[CONFIRM BEFORE PUBLICATION]: Verify from your Android Gradle dependencies whether the shipped APK contains any third-party SDKs (such as Firebase, analytics, crash reporting, or advertising SDKs). If none are included, replace this line with a clear statement confirming no third-party SDKs are bundled.',
    ],
  },
  {
    id: 'updates-rights',
    heading: '6. Policy Updates & User Controls',
    needsConfirmation: true,
    paragraphs: [
      'We may update this Privacy Policy whenever AIM FORGE PRO adds new features, changes permissions, or updates hosting providers. Any changes will be published on this page with an updated effective date.',
      'You can stop using the app or uninstall AIM FORGE PRO at any time via your Android settings, and you may disable optional permissions such as Display over other apps whenever you prefer.',
      '[CONFIRM BEFORE PUBLICATION]: If the Android APK collects or retains any off-device data, add applicable user access, deletion, and regional privacy disclosures here.',
    ],
  },
  {
    id: 'contact',
    heading: '7. Contact Us',
    needsConfirmation: false,
    paragraphs: [
      `If you have any questions about this Privacy Policy, app permissions, or AIM FORGE PRO, please email us at ${SITE_CONFIG.contactEmail}.`,
    ],
  },
];
