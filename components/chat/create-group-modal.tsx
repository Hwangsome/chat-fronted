"use client"

import { useState } from "react"
import { X, Search, Check, Users } from "lucide-react"
import { cn } from "@/lib/utils"
import { getAvatarColor } from "@/lib/avatar-colors"
import type { User } from "@/lib/chat-data"

interface CreateGroupModalProps {
  availableUsers: User[]
  onCreateGroup: (name: string, memberIds: string[]) => void
  onClose: () => void
}

export function CreateGroupModal({
  availableUsers,
  onCreateGroup,
  onClose,
}: CreateGroupModalProps) {
  const [step, setStep] = useState<"select" | "name">("select")
  const [search, setSearch] = useState("")
  const [selected, setSelected] = useState<string[]>([])
  const [groupName, setGroupName] = useState("")

  const contactUsers = availableUsers.filter(
    (u) =>
      u.id !== "me" &&
      u.name.toLowerCase().includes(search.toLowerCase()),
  )

  const toggleUser = (id: string) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    )
  }

  const handleNext = () => {
    if (selected.length >= 2) {
      setStep("name")
    }
  }

  const handleCreate = () => {
    if (groupName.trim() && selected.length >= 2) {
      onCreateGroup(groupName.trim(), selected)
      onClose()
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/20 backdrop-blur-sm">
      <div className="mx-4 w-full max-w-md rounded-2xl bg-card shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <div className="flex items-center gap-2">
            <Users className="h-5 w-5 text-primary" />
            <h3 className="text-base font-semibold text-foreground">
              {step === "select" ? "Create Group" : "Group Name"}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {step === "select" ? (
          <>
            {/* Selected chips */}
            {selected.length > 0 && (
              <div className="flex flex-wrap gap-1.5 border-b border-border px-5 py-3">
                {selected.map((id) => {
                  const user = availableUsers.find((u) => u.id === id)
                  if (!user) return null
                  return (
                    <button
                      key={id}
                      onClick={() => toggleUser(id)}
                      className="flex items-center gap-1 rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary transition-colors hover:bg-primary/20"
                    >
                      {user.name}
                      <X className="h-3 w-3" />
                    </button>
                  )
                })}
              </div>
            )}

            {/* Search */}
            <div className="px-5 py-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search contacts..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="h-9 w-full rounded-lg bg-muted pl-9 pr-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
                />
              </div>
              <p className="mt-2 text-xs text-muted-foreground">
                Select at least 2 members to create a group
              </p>
            </div>

            {/* User list */}
            <div className="max-h-64 overflow-y-auto px-3 pb-3">
              {contactUsers.map((user) => {
                const colors = getAvatarColor(user.avatar)
                const isSelected = selected.includes(user.id)
                return (
                  <button
                    key={user.id}
                    onClick={() => toggleUser(user.id)}
                    className={cn(
                      "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors",
                      isSelected ? "bg-primary/5" : "hover:bg-muted/60",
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
                        {user.avatar}
                      </div>
                      {user.status === "online" && (
                        <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-card bg-emerald-500" />
                      )}
                    </div>
                    <div className="flex-1">
                      <span className="text-sm font-medium text-foreground">{user.name}</span>
                      <p className="text-xs capitalize text-muted-foreground">{user.status}</p>
                    </div>
                    <div
                      className={cn(
                        "flex h-5 w-5 items-center justify-center rounded-full border-2 transition-colors",
                        isSelected
                          ? "border-primary bg-primary"
                          : "border-border",
                      )}
                    >
                      {isSelected && (
                        <Check className="h-3 w-3 text-primary-foreground" />
                      )}
                    </div>
                  </button>
                )
              })}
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
                onClick={handleNext}
                disabled={selected.length < 2}
                className={cn(
                  "flex-1 rounded-xl py-2.5 text-sm font-medium transition-all",
                  selected.length >= 2
                    ? "bg-primary text-primary-foreground shadow-sm hover:opacity-90"
                    : "bg-muted text-muted-foreground",
                )}
              >
                Next ({selected.length})
              </button>
            </div>
          </>
        ) : (
          <>
            {/* Group name input */}
            <div className="px-5 py-6">
              <div className="mb-4 flex justify-center">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
                  <Users className="h-8 w-8 text-primary" />
                </div>
              </div>
              <label className="mb-1.5 block text-sm font-medium text-foreground">
                Group Name
              </label>
              <input
                type="text"
                placeholder="Enter group name..."
                value={groupName}
                onChange={(e) => setGroupName(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleCreate()}
                autoFocus
                className="h-10 w-full rounded-xl bg-muted px-3.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
              <p className="mt-2 text-xs text-muted-foreground">
                {selected.length} members selected
              </p>
            </div>

            {/* Actions */}
            <div className="flex gap-2 border-t border-border px-5 py-4">
              <button
                onClick={() => setStep("select")}
                className="flex-1 rounded-xl bg-muted py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted/80"
              >
                Back
              </button>
              <button
                onClick={handleCreate}
                disabled={!groupName.trim()}
                className={cn(
                  "flex-1 rounded-xl py-2.5 text-sm font-medium transition-all",
                  groupName.trim()
                    ? "bg-primary text-primary-foreground shadow-sm hover:opacity-90"
                    : "bg-muted text-muted-foreground",
                )}
              >
                Create Group
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
