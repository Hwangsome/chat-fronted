"use client"

import { useState } from "react"
import { X, Search, Check, UserPlus } from "lucide-react"
import { cn } from "@/lib/utils"
import type { User, Conversation } from "@/lib/chat-data"
import { UserAvatar } from "./user-avatar"

interface AddMemberModalProps {
  conversation: Conversation
  availableUsers: User[]
  onAdd: (conversationId: string, userIds: string[]) => void
  onClose: () => void
}

export function AddMemberModal({
  conversation,
  availableUsers,
  onAdd,
  onClose,
}: AddMemberModalProps) {
  const [search, setSearch] = useState("")
  const [selected, setSelected] = useState<string[]>([])

  const memberIds = new Set(conversation.members.map((m) => m.id))
  const filteredUsers = availableUsers.filter(
    (u) =>
      !memberIds.has(u.id) &&
      u.id !== "me" &&
      u.name.toLowerCase().includes(search.toLowerCase()),
  )

  const toggleUser = (id: string) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    )
  }

  const handleConfirm = () => {
    if (selected.length > 0) {
      onAdd(conversation.id, selected)
      onClose()
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/20 backdrop-blur-sm">
      <div className="animate-pop-in mx-4 w-full max-w-md overflow-hidden rounded-3xl bg-card shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary/10">
              <UserPlus className="h-4 w-4 text-primary" />
            </div>
            <h3 className="text-base font-bold text-foreground">Add Members</h3>
          </div>
          <button
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-xl text-muted-foreground transition-all hover:bg-muted hover:text-foreground active:scale-95"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Selected chips */}
        {selected.length > 0 && (
          <div className="flex flex-wrap gap-1.5 border-t border-border px-5 py-3">
            {selected.map((id) => {
              const user = availableUsers.find((u) => u.id === id)
              if (!user) return null
              return (
                <button
                  key={id}
                  onClick={() => toggleUser(id)}
                  className="animate-scale-in flex items-center gap-1.5 rounded-full bg-primary/10 py-1 pl-1 pr-2.5 text-xs font-medium text-primary transition-colors hover:bg-primary/20"
                >
                  <UserAvatar
                    name={user.name}
                    letter={user.avatar}
                    avatarUrl={user.avatarUrl}
                    size="sm"
                  />
                  {user.name.split(" ")[0]}
                  <X className="h-3 w-3 opacity-60" />
                </button>
              )
            })}
          </div>
        )}

        {/* Search */}
        <div className="border-t border-border px-5 py-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search contacts..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="h-10 w-full rounded-xl bg-muted pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>
        </div>

        {/* User list */}
        <div className="custom-scrollbar max-h-64 overflow-y-auto px-3 pb-3">
          {filteredUsers.length === 0 ? (
            <div className="py-12 text-center">
              <p className="text-sm font-medium text-muted-foreground">No contacts available</p>
              <p className="mt-1 text-xs text-muted-foreground/60">All contacts are already in this group</p>
            </div>
          ) : (
            filteredUsers.map((user, i) => {
              const isSelected = selected.includes(user.id)
              return (
                <button
                  key={user.id}
                  onClick={() => toggleUser(user.id)}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-all",
                    isSelected ? "bg-primary/5" : "hover:bg-muted/60 active:scale-[0.99]",
                  )}
                  style={{ animationDelay: `${i * 30}ms` }}
                >
                  <UserAvatar
                    name={user.name}
                    letter={user.avatar}
                    avatarUrl={user.avatarUrl}
                    size="md"
                    showOnline
                    online={user.status === "online"}
                  />
                  <div className="flex-1">
                    <span className="text-sm font-medium text-foreground">{user.name}</span>
                    <p className={cn(
                      "text-xs",
                      user.status === "online" ? "text-emerald-600 dark:text-emerald-400" : "text-muted-foreground",
                    )}>
                      {user.status === "online" ? "Online" : user.status === "away" ? "Away" : "Offline"}
                    </p>
                  </div>
                  <div
                    className={cn(
                      "flex h-5 w-5 items-center justify-center rounded-full border-2 transition-all",
                      isSelected
                        ? "scale-110 border-primary bg-primary"
                        : "border-border",
                    )}
                  >
                    {isSelected && (
                      <Check className="h-3 w-3 text-primary-foreground" />
                    )}
                  </div>
                </button>
              )
            })
          )}
        </div>

        {/* Actions */}
        <div className="flex gap-2 border-t border-border px-5 py-4">
          <button
            onClick={onClose}
            className="flex-1 rounded-2xl bg-muted py-3 text-sm font-semibold text-foreground transition-all hover:bg-muted/80 active:scale-[0.99]"
          >
            Cancel
          </button>
          <button
            onClick={handleConfirm}
            disabled={selected.length === 0}
            className={cn(
              "flex-1 rounded-2xl py-3 text-sm font-semibold transition-all active:scale-[0.99]",
              selected.length > 0
                ? "bg-primary text-primary-foreground shadow-md shadow-primary/25 hover:opacity-90"
                : "bg-muted text-muted-foreground cursor-not-allowed",
            )}
          >
            Add {selected.length > 0 ? `(${selected.length})` : ""}
          </button>
        </div>
      </div>
    </div>
  )
}
