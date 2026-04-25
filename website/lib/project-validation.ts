export type ProjectInput = {
  name: string;
  localPath: string;
  liveUrl: string | null;
  notes: string | null;
  envSecrets: string | null;
};

export type ValidationResult =
  | { ok: true; data: ProjectInput }
  | { ok: false; error: string };

function cleanText(value: FormDataEntryValue | null): string {
  return String(value ?? "").trim();
}

function normalizePath(raw: string): string {
  return raw.replace(/[\\/]+$/g, "").trim();
}

function normalizeLiveUrl(raw: string): string | null {
  if (!raw) return null;
  try {
    const url = new URL(raw);
    if (!["http:", "https:"].includes(url.protocol)) return null;
    return url.toString();
  } catch {
    return null;
  }
}

export function validateProjectForm(formData: FormData): ValidationResult {
  const name = cleanText(formData.get("name"));
  const localPath = normalizePath(cleanText(formData.get("local_path")));
  const liveUrlInput = cleanText(formData.get("live_url"));
  const notesInput = cleanText(formData.get("notes") ?? formData.get("description"));
  const envSecretsInput = String(formData.get("env_secrets") ?? "").trim();

  if (name.length < 2 || name.length > 80) {
    return { ok: false, error: "Project name must be between 2 and 80 characters." };
  }
  if (localPath.length < 3 || localPath.length > 260) {
    return { ok: false, error: "Local path must be between 3 and 260 characters." };
  }
  if (/[<>|"]/u.test(localPath)) {
    return { ok: false, error: "Local path contains unsupported characters." };
  }

  const liveUrl = normalizeLiveUrl(liveUrlInput);
  if (liveUrlInput && !liveUrl) {
    return { ok: false, error: "Live URL must be a valid http or https address." };
  }

  return {
    ok: true,
    data: {
      name,
      localPath,
      liveUrl,
      notes: notesInput ? notesInput.slice(0, 1200) : null,
      envSecrets: envSecretsInput ? envSecretsInput.slice(0, 20000) : null,
    },
  };
}
