import { Button } from "@/components/ui/button"
import { PanelLeftClose, PanelLeftOpen } from "lucide-react"

interface EditorNavbarProps {
  isSidebarOpen: boolean
  onToggleSidebar: () => void
}

export function EditorNavbar({
  isSidebarOpen,
  onToggleSidebar,
}: EditorNavbarProps) {
  return (
    <header className="fixed inset-x-0 top-0 z-40 h-16 border-b border-border/60 bg-background/95 backdrop-blur-xl">
      <div className="mx-auto flex h-full w-full max-w-7xl items-center justify-between gap-4 px-4 lg:px-6">
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label={isSidebarOpen ? "Collapse sidebar" : "Expand sidebar"}
            onClick={onToggleSidebar}
            className="shrink-0"
          >
            {isSidebarOpen ? <PanelLeftClose className="h-4 w-4" /> : <PanelLeftOpen className="h-4 w-4" />}
          </Button>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-foreground">Editor Workspace</p>
            <p className="text-xs text-muted-foreground">Chapter shell and project navigation</p>
          </div>
        </div>

        <div className="hidden flex-1 items-center justify-center md:flex">
          <span className="rounded-full border border-border/70 bg-muted/40 px-3 py-1 text-xs uppercase tracking-[0.24em] text-muted-foreground">
            Draft view
          </span>
        </div>

        <div className="flex flex-1 justify-end" aria-hidden="true">
          <div className="h-8 w-16 rounded-md bg-muted/30" />
        </div>
      </div>
    </header>
  )
}
