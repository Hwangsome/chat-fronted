"use client"

import Image from "next/image"
import { MessageSquarePlus } from "lucide-react"

export function EmptyState() {
  return (
    <div className="flex h-full flex-col items-center justify-center bg-background px-4 text-center">
      <div className="animate-fade-in mb-6">
        <Image
          src="/images/empty-chat.jpg"
          alt="Start a conversation"
          width={240}
          height={240}
          className="rounded-3xl opacity-90"
        />
      </div>
      <h2 className="animate-slide-up mb-2 text-xl font-bold text-foreground">
        Welcome to WeChat
      </h2>
      <p className="animate-slide-up max-w-xs text-sm leading-relaxed text-muted-foreground">
        Select a conversation to start chatting, or create a new group to connect with friends.
      </p>
      <div className="animate-slide-up mt-6 flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
        <MessageSquarePlus className="h-4 w-4" />
        <span>Click + to start a new group</span>
      </div>
    </div>
  )
}
