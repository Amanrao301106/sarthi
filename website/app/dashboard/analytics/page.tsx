import { prisma } from "@/lib/prisma";
import {
  estimateBytesFromContent,
  formatBytes,
  formatRelativeTime,
} from "@/lib/project-stats";
import { createServerSupabase } from "@/lib/supabase-server";
import { redirect } from "next/navigation";

export default async function DashboardAnalyticsPage() {
  const supabase = await createServerSupabase();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const projects = await prisma.project.findMany({
    where: { userId: user.id },
    select: {
      id: true,
      name: true,
      files: {
        select: { updatedAt: true, content: true },
      },
    },
  });

  const totalProjects = projects.length;
  const totalFiles = projects.reduce((sum, project) => sum + project.files.length, 0);
  const totalBytes = projects.reduce(
    (sum, project) =>
      sum +
      project.files.reduce(
        (inner, file) => inner + estimateBytesFromContent(file.content),
        0,
      ),
    0,
  );
  const latestSync =
    projects
      .flatMap((project) => project.files.map((file) => file.updatedAt))
      .filter(Boolean)
      .sort((a, b) => (b?.getTime() ?? 0) - (a?.getTime() ?? 0))[0] ?? null;

  return (
    <>
      <section className="mb-10">
        <p className="ao-kicker">Workspace</p>
        <h1 className="ao-title-page">Analytics</h1>
        <p className="mt-3 max-w-2xl text-[#8b9cb8]">
          Real project and sync metrics pulled from your current workspace.
        </p>
      </section>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="ao-panel p-8">
          <p className="text-sm text-[#8b9cb8]">Projects</p>
          <p className="mt-2 text-4xl font-bold text-white">{totalProjects}</p>
        </div>
        <div className="ao-panel p-8">
          <p className="text-sm text-[#8b9cb8]">Tracked files</p>
          <p className="mt-2 text-4xl font-bold text-white">{totalFiles}</p>
        </div>
        <div className="ao-panel p-8">
          <p className="text-sm text-[#8b9cb8]">Estimated inline storage</p>
          <p className="mt-2 text-4xl font-bold text-white">{formatBytes(totalBytes)}</p>
        </div>
      </div>

      <div className="ao-panel mt-6 p-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
          <h2 className="text-lg font-bold text-white">Project activity</h2>
          <span className="text-sm text-[#8b9cb8]">
            Last sync: {formatRelativeTime(latestSync)}
          </span>
        </div>
        <div className="mt-6 space-y-4">
          {projects.length === 0 ? (
            <p className="text-sm text-[#8b9cb8]">
              No projects yet. Add one from the dashboard and run the sync engine.
            </p>
          ) : (
            projects.map((project) => {
              const projectLatest =
                project.files
                  .map((file) => file.updatedAt)
                  .filter(Boolean)
                  .sort((a, b) => (b?.getTime() ?? 0) - (a?.getTime() ?? 0))[0] ?? null;
              const bytes = project.files.reduce(
                (sum, file) => sum + estimateBytesFromContent(file.content),
                0,
              );

              return (
                <div
                  key={project.id}
                  className="flex flex-col gap-2 rounded-xl border border-white/8 bg-white/3 px-5 py-4 md:flex-row md:items-center md:justify-between"
                >
                  <div>
                    <p className="font-semibold text-white">{project.name}</p>
                    <p className="text-sm text-[#8b9cb8]">
                      {project.files.length} files tracked
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-4 text-sm text-[#8b9cb8]">
                    <span>{formatBytes(bytes)}</span>
                    <span>{formatRelativeTime(projectLatest)}</span>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </>
  );
}
