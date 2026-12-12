/**
 * AIM FORGE PRO — Centralized Deployment & Brand Configuration
 *
 * BEFORE PUBLISHING ON CLOUDFLARE PAGES:
 * 1. Review and finalize any remaining `[CONFIRM BEFORE PUBLICATION]` sections in `src/data/privacyPolicy.ts`.
 */

export const SITE_CONFIG = {
  brandName: 'AIM FORGE PRO',
  version: '1.0',
  format: 'APK',
  fileSize: 'Approximately 16 MB',
  platform: 'Android',
  distributionNote: 'Direct Android APK distribution (outside Google Play)',

  /**
   * Direct Android APK Release Download URL
   */
  apkDownloadUrl:
    'https://github.com/brolyvegeta666-maker/aim-forge-pro-downloads/releases/download/v1.0/AIM-FORGE-PRO-v1.0.apk',
  apkSuggestedFilename: 'AIM-FORGE-PRO-v1.0.apk',

  /**
   * Verified Support Contact Email
   */
  contactEmail: 'support.aimforgepro@gmail.com',

  copyrightYear: 2026,
} as const;

export const ASSETS = {
  heroBackdrop: '/src/assets/images/hero_gaming_backdrop_1796990811639.jpg',
  optimizationHardware: '/src/assets/images/optimization_hardware_art_1796990813568.jpg',
  showcaseGameScene: '/src/assets/images/showcase_game_scene_1796990811843.jpg',
  downloadTechSurface: '/src/assets/images/download_tech_surface_1796990814939.jpg',
} as const;
