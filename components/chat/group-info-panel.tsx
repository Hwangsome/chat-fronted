"use client"

import { X, Crown } from "lucide-react"
import { cn } from "@/lib/utils"
import type { Conversation } from "@/lib/chat-data"
import { UserAvatar } from "./user-avatar"

interface GroupInfoPanelProps {
  conversation: Conversation
  onClose: () => void
}

export function GroupInfoPanel({ conversation, onClose }: GroupInfoPanelProps) {
  const onlineCount = conversation.members.filter((m) => m.status === "online").length

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/20 backdrop-blur-sm">
      <div
        className="animate-pop-in mx-4 w-full max-w-md overflow-hidden rounded-3xl bg-card shadow-2xl"
        role="dialog"
        aria-label="Group info"
      >
        {/* Header */}
        <div className="relative bg-primary/5 px-6 pb-6 pt-5">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-base font-bold text-foreground">Group Info</h3>
            <button
              onClick={onClose}
              className="flex h-8 w-8 items-center justify-center rounded-xl text-muted-foreground transition-all hover:bg-muted hover:text-foreground active:scale-95"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="flex items-center gap-4">
            <UserAvatar
              name={conversation.name}
              letter={conversation.avatar}
              isGroup
              size="xl"
            />
            <div>
              <h4 className="text-lg font-bold text-foreground">{conversation.name}</h4>
              <p className="mt-0.5 text-sm text-muted-foreground">
                {conversation.members.length} members
              </p>
              <div className="mt-1.5 flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                <span className="text-xs text-muted-foreground">{onlineCount} online now</span>
              </div>
            </div>
          </div>
        </div>

        {/* Members list */}
        <div className="px-4 py-3">
          <h5 className="mb-2 px-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground/70">
            Members ({conversation.members.length})
          </h5>
          <div className="custom-scrollbar max-h-72 overflow-y-auto">
            {conversation.members.map((member, i) => {
              const isOwner = member.id === conversation.ownerId
              return (
                <div
                  key={member.id}
                  className="animate-slide-up flex items-center gap-3 rounded-xl px-2 py-2.5 transition-colors hover:bg-muted/50"
                  style={{ animationDelay: `${i * 40}ms`, animationFillMode: "backwards" }}
                >
                  <UserAvatar
                    name={member.name}
                    letter={member.avatar}
                    avatarUrl={member.avatarUrl}
                    size="md"
                    showOnline
                    online={member.status === "online"}
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-foreground">
                        {member.id === "me" ? "You" : member.name}
                      </span>
                      {isOwner && (
                        <span className="flex items-center gap-0.5 rounded-full bg-amber-100 px-1.5 py-0.5 text-[10px] font-semibold text-amber-700 dark:bg-amber-900/40 dark:text-amber-300">
                          <Crown className="h-2.5 w-2.5" />
                          Owner
                        </span>
                      )}
                    </div>
                    <span className={cn(
                      "text-xs",
                      member.status === "online"
                        ? "text-emerald-600 dark:text-emerald-400"
                        : "text-muted-foreground",
                    )}>
                      {member.status === "online" ? "Online" : member.status === "away" ? "Away" : "Offline"}
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Close button */}
        <div className="border-t border-border px-5 py-4">
          <button
            onClick={onClose}
            className="w-full rounded-2xl bg-muted py-3 text-sm font-semibold text-foreground transition-all hover:bg-muted/80 active:scale-[0.99]"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )
}
