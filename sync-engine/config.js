/** Batch sync interval in seconds */
export const syncIntervalSeconds = 5;

/** Re-fetch project list from Supabase (new folders / paths) */
export const projectRefreshSeconds = 60;

export const ignoredPathGlobs = [
  "**/node_modules/**",
  "**/.git/**",
  "**/.next/**",
  "**/dist/**",
  "**/build/**",
  "**/.turbo/**",
  "**/.cache/**",
  "**/.DS_Store",
  "**/Thumbs.db",
  "**/*.log",
  "**/.env*",
];

export const initialScanEnabled = process.env.INITIAL_SCAN !== "false";
