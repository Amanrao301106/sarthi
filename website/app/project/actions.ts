"use server";

import { encryptProjectSecrets } from "@/lib/project-secrets";
import { validateProjectForm } from "@/lib/project-validation";
import { prisma } from "@/lib/prisma";
import { createServerSupabase } from "@/lib/supabase-server";
import { revalidatePath } from "next/cache";

export async function updateProjectSettings(projectId: string, formData: FormData) {
  const supabase = await createServerSupabase();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return;

  const parsed = validateProjectForm(formData);
  if (!parsed.ok) return;

  await prisma.project.updateMany({
    where: { id: projectId, userId: user.id },
    data: {
      name: parsed.data.name,
      localPath: parsed.data.localPath,
      liveUrl: parsed.data.liveUrl,
      envSecrets: encryptProjectSecrets(parsed.data.envSecrets),
      notes: parsed.data.notes,
    },
  });

  revalidatePath("/dashboard");
  revalidatePath(`/project/${projectId}/edit`);
  revalidatePath(`/project/${projectId}/files`);
}
