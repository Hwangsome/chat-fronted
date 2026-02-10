"use client"

import { useState } from "react"
import { Search, Plus, MessageSquare, Pin } from "lucide-react"
import { cn } from "@/lib/utils"
import type { Conversation } from "@/lib/chat-data"
import { formatDistanceToNow } from "date-fns"
import { UserAvatar } from "./user-avatar"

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
  const [focused, setFocused] = useState(false)

  const filtered = conversations.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase()),
  )

  const pinned = filtered.filter((c) => c.pinned)
  const unpinned = filtered.filter((c) => !c.pinned)

  return (
    <div className="flex h-full flex-col bg-card">
      {/* Header */}
      <div className="flex items-center justify-between px-5 pb-1 pt-5">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-foreground">Messages</h1>
          <p className="text-xs text-muted-foreground">
            {conversations.filter((c) => c.unreadCount > 0).length} unread conversations
          </p>
        </div>
        <button
          onClick={onCreateGroup}
          className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm transition-all hover:opacity-90 active:scale-95"
          aria-label="Create group chat"
        >
          <Plus className="h-4 w-4" strokeWidth={2.5} />
        </button>
      </div>

      {/* Search */}
      <div className="px-4 py-3">
        <div
          className={cn(
            "relative rounded-xl transition-all",
            focused && "ring-2 ring-primary/30",
          )}
        >
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search conversations..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            className="h-10 w-full rounded-xl bg-muted pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
          />
        </div>
      </div>

      {/* List */}
      <div className="custom-scrollbar flex-1 overflow-y-auto px-2">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-4 py-16 text-center">
            <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-muted">
              <MessageSquare className="h-6 w-6 text-muted-foreground" />
            </div>
            <p className="text-sm font-medium text-muted-foreground">No conversations found</p>
            <p className="mt-1 text-xs text-muted-foreground/70">Try a different search term</p>
          </div>
        ) : (
          <>
            {pinned.length > 0 && (
              <div className="mb-1 px-3 pt-1">
                <span className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground/60">
                  <Pin className="h-2.5 w-2.5" />
                  Pinned
                </span>
              </div>
            )}
            {pinned.map((conv) => (
              <ConversationItem
                key={conv.id}
                conv={conv}
                active={activeId === conv.id}
                onSelect={onSelect}
              />
            ))}
            {pinned.length > 0 && unpinned.length > 0 && (
              <div className="my-1 mx-3 border-t border-border/50" />
            )}
            {unpinned.map((conv) => (
              <ConversationItem
                key={conv.id}
                conv={conv}
                active={activeId === conv.id}
                onSelect={onSelect}
              />
            ))}
          </>
        )}
      </div>
    </div>
  )
}

function ConversationItem({
  conv,
  active,
  onSelect,
}: {
  conv: Conversation
  active: boolean
  onSelect: (id: string) => void
}) {
  const otherMember = conv.members.find((m) => m.id !== "me")

  return (
    <button
      onClick={() => onSelect(conv.id)}
      className={cn(
        "group flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition-all",
        active
          ? "bg-primary/10"
          : "hover:bg-muted/70 active:scale-[0.99]",
      )}
    >
      <UserAvatar
        name={conv.name}
        letter={conv.avatar}
        avatarUrl={conv.avatarUrl}
        isGroup={conv.isGroup}
        size="lg"
        showOnline={!conv.isGroup}
        online={otherMember?.status === "online"}
      />

      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between">
          <span
            className={cn(
              "truncate text-sm text-foreground",
              conv.unreadCount > 0 ? "font-bold" : "font-medium",
            )}
          >
            {conv.name}
          </span>
          {conv.lastMessageTime && (
            <span className={cn(
              "ml-2 flex-shrink-0 text-[11px]",
              conv.unreadCount > 0 ? "font-medium text-primary" : "text-muted-foreground",
            )}>
              {formatDistanceToNow(conv.lastMessageTime, { addSuffix: false })}
            </span>
          )}
        </div>
        <div className="mt-0.5 flex items-center justify-between">
          <p className={cn(
            "truncate text-xs leading-relaxed",
            conv.unreadCount > 0 ? "text-foreground/70" : "text-muted-foreground",
          )}>
            {conv.lastMessage || "No messages yet"}
          </p>
          {conv.unreadCount > 0 && (
            <span className="ml-2 flex h-[18px] min-w-[18px] flex-shrink-0 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-primary-foreground shadow-sm">
              {conv.unreadCount > 99 ? "99+" : conv.unreadCount}
            </span>
          )}
        </div>
      </div>
    </button>
  )
}
