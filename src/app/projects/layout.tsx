import type { ReactNode } from "react";

/**
 * /projects route layout — matches homepage light theme for site consistency.
 * Dark hero images sit as inset cinematic windows on the light page (a16z /
 * Pentagram / Linear pattern), more dramatic than dark-on-dark.
 */
export default function ProjectsLayout({ children }: { children: ReactNode }) {
  return (
    <div className="bg-background text-foreground min-h-screen">
      {children}
    </div>
  );
}
