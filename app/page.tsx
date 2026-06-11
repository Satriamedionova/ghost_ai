"use client"

import { useState } from "react"

import { EditorNavbar } from "@/components/editor/editor-navbar"
import { ProjectSidebar } from "@/components/editor/project-sidebar"

export default function Home() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)

  return (
    <main className="min-h-screen bg-background text-foreground">
      <EditorNavbar
        isSidebarOpen={isSidebarOpen}
        onToggleSidebar={() => setIsSidebarOpen((current) => !current)}
      />

      <ProjectSidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      <section className="pt-16">
        <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-7xl flex-col gap-6 p-6 lg:p-10">
          <div className="rounded-3xl border border-border/60 bg-card/80 p-6 shadow-[0_24px_60px_rgba(15,23,42,0.35)] backdrop-blur-xl">
            <p className="text-sm uppercase tracking-[0.28em] text-muted-foreground">
              Editor shell
            </p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
              A polished workspace chrome for the next editor chapters.
            </h1>
            <p className="mt-4 max-w-2xl text-muted-foreground">
              The top navbar and floating project sidebar are now in place, with the sidebar
              sliding in without displacing the canvas area beneath it.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <article className="rounded-3xl border border-border/60 bg-card/70 p-6 shadow-[0_18px_50px_rgba(15,23,42,0.25)] backdrop-blur-xl">
              <h2 className="text-xl font-semibold text-foreground">Canvas preview</h2>
              <p className="mt-3 text-sm text-muted-foreground">
                This section is intentionally left open for the upcoming editor content, while the
                chrome around it remains stable and reusable.
              </p>
              <div className="mt-6 rounded-2xl border border-dashed border-border/70 bg-background/70 p-4 text-sm text-muted-foreground">
                Placeholder board area for the editor surface.
              </div>
            </article>

            <article className="rounded-3xl border border-border/60 bg-card/70 p-6 shadow-[0_18px_50px_rgba(15,23,42,0.25)] backdrop-blur-xl">
              <h2 className="text-xl font-semibold text-foreground">Status</h2>
              <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
                <li>• Sidebar toggle state is handled in the home page.</li>
                <li>• The navbar and project shell follow the dark design tokens from the app theme.</li>
                <li>• Dialog wiring remains available for future modal work.</li>
              </ul>
            </article>
          </div>
        </div>
      </section>
    </main>
  )
}
