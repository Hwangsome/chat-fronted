"use client"

import { MessageSquare } from "lucide-react"

export function EmptyState() {
  return (
    <div className="flex h-full flex-col items-center justify-center bg-background px-4 text-center">
      <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-muted">
        <MessageSquare className="h-8 w-8 text-muted-foreground" />
      </div>
      <h2 className="mb-1 text-lg font-semibold text-foreground">
        Welcome to WeChat
      </h2>
      <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
        Select a conversation from the sidebar to start chatting, or create a new group.
      </p>
    </div>
  )
}
