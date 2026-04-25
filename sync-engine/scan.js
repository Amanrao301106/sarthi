import fs from "fs/promises";
import path from "path";
import { initialScanEnabled, ignoredPathGlobs } from "./config.js";
import { addChange, getChanges } from "./memory.js";

function shouldIgnore(relPath) {
  const lower = relPath.toLowerCase();
  return ignoredPathGlobs.some((pattern) => {
    const normalized = pattern
      .replaceAll("**/", "")
      .replaceAll("/**", "")
      .replaceAll("*", "")
      .toLowerCase();
    return normalized && lower.includes(normalized);
  });
}

async function walk(projectId, root, current = root) {
  let entries = [];
  try {
    entries = await fs.readdir(current, { withFileTypes: true });
  } catch {
    return;
  }

  for (const entry of entries) {
    const abs = path.join(current, entry.name);
    const rel = path.relative(root, abs).split(path.sep).join("/");
    if (!rel || shouldIgnore(rel)) continue;
    if (entry.isDirectory()) {
      await walk(projectId, root, abs);
      continue;
    }
    if (!entry.isFile()) continue;
    addChange(projectId, {
      file_name: rel,
      change_type: "modify",
      timestamp: new Date().toISOString(),
    });
  }
}

export async function enqueueInitialScan(project) {
  if (!initialScanEnabled) return;
  if (getChanges(project.id).length > 0) return;
  await walk(project.id, project.root);
}
