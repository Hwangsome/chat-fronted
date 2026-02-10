"use client"

import { useState } from "react"
import { X, UserMinus, Check, AlertTriangle } from "lucide-react"
import { cn } from "@/lib/utils"
import type { Conversation } from "@/lib/chat-data"
import { UserAvatar } from "./user-avatar"

interface RemoveMemberModalProps {
  conversation: Conversation
  onRemove: (conversationId: string, userIds: string[]) => void
  onClose: () => void
}

export function RemoveMemberModal({
  conversation,
  onRemove,
  onClose,
}: RemoveMemberModalProps) {
  const [selected, setSelected] = useState<string[]>([])

  const removableMembers = conversation.members.filter(
    (m) => m.id !== "me" && m.id !== conversation.ownerId,
  )

  const toggleUser = (id: string) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    )
  }

  const handleConfirm = () => {
    if (selected.length > 0) {
      onRemove(conversation.id, selected)
      onClose()
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/20 backdrop-blur-sm">
      <div className="animate-pop-in mx-4 w-full max-w-md overflow-hidden rounded-3xl bg-card shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-destructive/10">
              <UserMinus className="h-4 w-4 text-destructive" />
            </div>
            <h3 className="text-base font-bold text-foreground">Remove Members</h3>
          </div>
          <button
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-xl text-muted-foreground transition-all hover:bg-muted hover:text-foreground active:scale-95"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Description */}
        <div className="border-t border-border px-5 py-3">
          <div className="flex items-start gap-2 rounded-xl bg-destructive/5 px-3 py-2.5">
            <AlertTriangle className="mt-0.5 h-4 w-4 flex-shrink-0 text-destructive/70" />
            <p className="text-xs leading-relaxed text-muted-foreground">
              Select members to remove from <span className="font-semibold text-foreground">{conversation.name}</span>. They will no longer have access to this group.
            </p>
          </div>
        </div>

        {/* Member list */}
        <div className="custom-scrollbar max-h-64 overflow-y-auto px-3 pb-3">
          {removableMembers.length === 0 ? (
            <div className="py-12 text-center">
              <p className="text-sm font-medium text-muted-foreground">No removable members</p>
              <p className="mt-1 text-xs text-muted-foreground/60">Group owners cannot be removed</p>
            </div>
          ) : (
            removableMembers.map((member) => {
              const isSelected = selected.includes(member.id)
              return (
                <button
                  key={member.id}
                  onClick={() => toggleUser(member.id)}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-all",
                    isSelected
                      ? "bg-destructive/5"
                      : "hover:bg-muted/60 active:scale-[0.99]",
                  )}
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
                    <span className="text-sm font-medium text-foreground">{member.name}</span>
                    <p className={cn(
                      "text-xs",
                      member.status === "online" ? "text-emerald-600 dark:text-emerald-400" : "text-muted-foreground",
                    )}>
                      {member.status === "online" ? "Online" : member.status === "away" ? "Away" : "Offline"}
                    </p>
                  </div>
                  <div
                    className={cn(
                      "flex h-5 w-5 items-center justify-center rounded-full border-2 transition-all",
                      isSelected
                        ? "scale-110 border-destructive bg-destructive"
                        : "border-border",
                    )}
                  >
                    {isSelected && (
                      <Check className="h-3 w-3 text-destructive-foreground" />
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
                ? "bg-destructive text-destructive-foreground shadow-md shadow-destructive/25 hover:opacity-90"
                : "bg-muted text-muted-foreground cursor-not-allowed",
            )}
          >
            Remove {selected.length > 0 ? `(${selected.length})` : ""}
          </button>
        </div>
      </div>
    </div>
  )
}
