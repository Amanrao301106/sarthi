export function formatRelativeTime(date: Date | null | undefined): string {
  if (!date) return "Never";
  const seconds = Math.floor((Date.now() - date.getTime()) / 1000);
  if (seconds < 60) return "Just now";
  if (seconds < 3600) return `${Math.floor(seconds / 60)} min ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)} h ago`;
  return `${Math.floor(seconds / 86400)} d ago`;
}

export function syncHealthForTimestamp(date: Date | null | undefined): {
  label: string;
  tone: "ok" | "warn" | "err";
} {
  if (!date) return { label: "Awaiting first sync", tone: "err" };
  const ageMs = Date.now() - date.getTime();
  if (ageMs < 15 * 60 * 1000) return { label: "Healthy", tone: "ok" };
  if (ageMs < 24 * 60 * 60 * 1000) return { label: "Delayed", tone: "warn" };
  return { label: "Stale", tone: "err" };
}

export function estimateBytesFromContent(content: string): number {
  return Buffer.byteLength(content, "utf8");
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  if (bytes < 1024 * 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  return `${(bytes / (1024 * 1024 * 1024)).toFixed(1)} GB`;
}
