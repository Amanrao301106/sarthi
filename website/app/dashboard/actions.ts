"use server";

import { encryptProjectSecrets } from "@/lib/project-secrets";
import { validateProjectForm } from "@/lib/project-validation";
import { prisma } from "@/lib/prisma";
import { createServerSupabase } from "@/lib/supabase-server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function createProject(formData: FormData) {
  const supabase = await createServerSupabase();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const parsed = validateProjectForm(formData);
  if (!parsed.ok) {
    redirect(`/dashboard/new?error=${encodeURIComponent(parsed.error)}`);
  }

  try {
    await prisma.project.create({
      data: {
        userId: user.id,
        name: parsed.data.name,
        localPath: parsed.data.localPath,
        liveUrl: parsed.data.liveUrl,
        notes: parsed.data.notes,
        envSecrets: encryptProjectSecrets(parsed.data.envSecrets),
      },
    });
  } catch (e) {
    console.error("[createProject]", e);
    redirect("/dashboard/new?error=save");
  }

  revalidatePath("/dashboard");
  redirect("/dashboard");
}
