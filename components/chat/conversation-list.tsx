"use client"

import { useState } from "react"
import { Search, Plus, Users, MessageSquare } from "lucide-react"
import { cn } from "@/lib/utils"
import { getAvatarColor } from "@/lib/avatar-colors"
import type { Conversation } from "@/lib/chat-data"
import { formatDistanceToNow } from "date-fns"

interface ConversationListProps {
  conversations: Conversation[]
  activeId: string | null
  onSelect: (id: string) => void
  onCreateGroup: () => void
}

export function ConversationList({
  conversations,
  activeId,
  onSelect,
  onCreateGroup,
}: ConversationListProps) {
  const [search, setSearch] = useState("")

  const filtered = conversations.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase()),
  )

  return (
    <div className="flex h-full flex-col bg-card">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <h1 className="text-lg font-semibold text-foreground">Messages</h1>
        <button
          onClick={onCreateGroup}
          className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          aria-label="Create group chat"
        >
          <Plus className="h-5 w-5" />
        </button>
      </div>

      {/* Search */}
      <div className="px-3 py-2">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search conversations..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="h-9 w-full rounded-lg bg-muted pl-9 pr-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
        </div>
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-4 py-12 text-center">
            <MessageSquare className="mb-2 h-8 w-8 text-muted-foreground/50" />
            <p className="text-sm text-muted-foreground">No conversations found</p>
          </div>
        ) : (
          filtered.map((conv) => {
            const colors = getAvatarColor(conv.avatar)
            return (
              <button
                key={conv.id}
                onClick={() => onSelect(conv.id)}
                className={cn(
                  "flex w-full items-center gap-3 px-3 py-3 text-left transition-colors hover:bg-muted/60",
                  activeId === conv.id && "bg-primary/10 hover:bg-primary/10",
                )}
              >
                {/* Avatar */}
                <div className="relative flex-shrink-0">
                  <div
                    className={cn(
                      "flex h-12 w-12 items-center justify-center rounded-full text-sm font-semibold",
                      colors.bg,
                      colors.text,
                    )}
                  >
                    {conv.isGroup ? (
                      <Users className="h-5 w-5" />
                    ) : (
                      conv.avatar
                    )}
                  </div>
                  {!conv.isGroup && conv.members[1]?.status === "online" && (
                    <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-card bg-emerald-500" />
                  )}
                </div>

                {/* Content */}
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between">
                    <span
                      className={cn(
                        "truncate text-sm font-medium text-foreground",
                        conv.unreadCount > 0 && "font-semibold",
                      )}
                    >
                      {conv.name}
                    </span>
                    {conv.lastMessageTime && (
                      <span className="ml-2 flex-shrink-0 text-xs text-muted-foreground">
                        {formatDistanceToNow(conv.lastMessageTime, {
                          addSuffix: false,
                        })}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="truncate text-xs text-muted-foreground">
                      {conv.lastMessage || "No messages yet"}
                    </p>
                    {conv.unreadCount > 0 && (
                      <span className="ml-2 flex h-5 min-w-5 flex-shrink-0 items-center justify-center rounded-full bg-primary px-1.5 text-[10px] font-bold text-primary-foreground">
                        {conv.unreadCount}
                      </span>
                    )}
                  </div>
                </div>
              </button>
            )
          })
        )}
      </div>
    </div>
  )
}
