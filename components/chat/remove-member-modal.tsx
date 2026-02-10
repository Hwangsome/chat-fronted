"use client"

import { useState } from "react"
import { X, UserMinus, Check } from "lucide-react"
import { cn } from "@/lib/utils"
import { getAvatarColor } from "@/lib/avatar-colors"
import type { Conversation } from "@/lib/chat-data"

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
      <div className="mx-4 w-full max-w-md rounded-2xl bg-card shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <div className="flex items-center gap-2">
            <UserMinus className="h-5 w-5 text-destructive" />
            <h3 className="text-base font-semibold text-foreground">Remove Members</h3>
          </div>
          <button
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Description */}
        <div className="px-5 py-3">
          <p className="text-sm text-muted-foreground">
            Select members to remove from &ldquo;{conversation.name}&rdquo;
          </p>
        </div>

        {/* Member list */}
        <div className="max-h-64 overflow-y-auto px-3 pb-3">
          {removableMembers.length === 0 ? (
            <div className="py-8 text-center text-sm text-muted-foreground">
              No members can be removed
            </div>
          ) : (
            removableMembers.map((member) => {
              const colors = getAvatarColor(member.avatar)
              const isSelected = selected.includes(member.id)
              return (
                <button
                  key={member.id}
                  onClick={() => toggleUser(member.id)}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors",
                    isSelected
                      ? "bg-destructive/5"
                      : "hover:bg-muted/60",
                  )}
                >
                  <div className="relative">
                    <div
                      className={cn(
                        "flex h-10 w-10 items-center justify-center rounded-full text-sm font-semibold",
                        colors.bg,
                        colors.text,
                      )}
                    >
                      {member.avatar}
                    </div>
                    {member.status === "online" && (
                      <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-card bg-emerald-500" />
                    )}
                  </div>
                  <div className="flex-1">
                    <span className="text-sm font-medium text-foreground">{member.name}</span>
                    <p className="text-xs capitalize text-muted-foreground">{member.status}</p>
                  </div>
                  <div
                    className={cn(
                      "flex h-5 w-5 items-center justify-center rounded-full border-2 transition-colors",
                      isSelected
                        ? "border-destructive bg-destructive"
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
            className="flex-1 rounded-xl bg-muted py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted/80"
          >
            Cancel
          </button>
          <button
            onClick={handleConfirm}
            disabled={selected.length === 0}
            className={cn(
              "flex-1 rounded-xl py-2.5 text-sm font-medium transition-all",
              selected.length > 0
                ? "bg-destructive text-destructive-foreground shadow-sm hover:opacity-90"
                : "bg-muted text-muted-foreground",
            )}
          >
            Remove ({selected.length})
          </button>
        </div>
      </div>
    </div>
  )
}
