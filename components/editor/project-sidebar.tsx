"use client"

import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { cn } from "@/lib/utils"
import { Plus, X } from "lucide-react"

interface ProjectSidebarProps {
  isOpen: boolean
  onClose: () => void
}

export function ProjectSidebar({ isOpen, onClose }: ProjectSidebarProps) {
  return (
    <aside
      className={cn(
        "fixed inset-y-0 left-0 z-30 flex h-screen w-80 flex-col border-r border-border/60 bg-card/95 shadow-2xl shadow-black/20 backdrop-blur-xl transition-transform duration-200 ease-out",
        isOpen ? "translate-x-0" : "-translate-x-full"
      )}
      aria-hidden={!isOpen}
    >
      <div className="flex items-center justify-between border-b border-border/60 px-4 py-4">
        <div>
          <p className="text-sm font-semibold text-foreground">Projects</p>
          <p className="text-xs text-muted-foreground">Open drafts and shared workspaces</p>
        </div>
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          aria-label="Close projects sidebar"
          onClick={onClose}
        >
          <X className="h-4 w-4" />
        </Button>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4">
        <Tabs defaultValue="projects" className="gap-4">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="projects">My Projects</TabsTrigger>
            <TabsTrigger value="shared">Shared</TabsTrigger>
          </TabsList>

          <TabsContent value="projects" className="mt-4 rounded-xl border border-dashed border-border/70 bg-background/70 p-4 text-sm text-muted-foreground">
            No projects are available yet. Start a new project to populate this workspace.
          </TabsContent>

          <TabsContent value="shared" className="mt-4 rounded-xl border border-dashed border-border/70 bg-background/70 p-4 text-sm text-muted-foreground">
            Shared projects will appear here once collaborators are added to the editor.
          </TabsContent>
        </Tabs>
      </div>

      <div className="border-t border-border/60 p-4">
        <Button type="button" variant="default" className="w-full justify-center gap-2">
          <Plus className="h-4 w-4" />
          New Project
        </Button>
      </div>
    </aside>
  )
}
