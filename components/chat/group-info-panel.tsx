"use client"

import { X, Crown, Users } from "lucide-react"
import { cn } from "@/lib/utils"
import { getAvatarColor } from "@/lib/avatar-colors"
import type { Conversation } from "@/lib/chat-data"

interface GroupInfoPanelProps {
  conversation: Conversation
  onClose: () => void
}

export function GroupInfoPanel({ conversation, onClose }: GroupInfoPanelProps) {
  const colors = getAvatarColor(conversation.avatar)

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/20 backdrop-blur-sm">
      <div className="mx-4 w-full max-w-md rounded-2xl bg-card shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <h3 className="text-base font-semibold text-foreground">Group Info</h3>
          <button
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Group details */}
        <div className="flex flex-col items-center px-5 py-6">
          <div
            className={cn(
              "mb-3 flex h-20 w-20 items-center justify-center rounded-full text-2xl font-bold",
              colors.bg,
              colors.text,
            )}
          >
            <Users className="h-8 w-8" />
          </div>
          <h4 className="text-lg font-semibold text-foreground">{conversation.name}</h4>
          <p className="text-sm text-muted-foreground">
            {conversation.members.length} members
          </p>
        </div>

        {/* Members list */}
        <div className="border-t border-border px-5 py-3">
          <h5 className="mb-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Members
          </h5>
          <div className="max-h-64 overflow-y-auto">
            {conversation.members.map((member) => {
              const memberColors = getAvatarColor(member.avatar)
              const isOwner = member.id === conversation.ownerId
              return (
                <div
                  key={member.id}
                  className="flex items-center gap-3 rounded-lg px-2 py-2.5"
                >
                  <div className="relative">
                    <div
                      className={cn(
                        "flex h-10 w-10 items-center justify-center rounded-full text-sm font-semibold",
                        memberColors.bg,
                        memberColors.text,
                      )}
                    >
                      {member.avatar}
                    </div>
                    {member.status === "online" && (
                      <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-card bg-emerald-500" />
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-foreground">
                        {member.id === "me" ? "You" : member.name}
                      </span>
                      {isOwner && (
                        <span className="flex items-center gap-0.5 rounded-full bg-amber-100 px-1.5 py-0.5 text-[10px] font-medium text-amber-700 dark:bg-amber-900/40 dark:text-amber-300">
                          <Crown className="h-2.5 w-2.5" />
                          Owner
                        </span>
                      )}
                    </div>
                    <span className="text-xs capitalize text-muted-foreground">
                      {member.status}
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
            className="w-full rounded-xl bg-muted py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted/80"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )
}
