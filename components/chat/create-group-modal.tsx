"use client"

import { useState } from "react"
import { X, Search, Check, Users, ArrowRight, Sparkles } from "lucide-react"
import { cn } from "@/lib/utils"
import type { User } from "@/lib/chat-data"
import { UserAvatar } from "./user-avatar"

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
      <div className="animate-pop-in mx-4 w-full max-w-md overflow-hidden rounded-3xl bg-card shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary/10">
              <Users className="h-4 w-4 text-primary" />
            </div>
            <div>
              <h3 className="text-base font-bold text-foreground">
                {step === "select" ? "New Group" : "Name Your Group"}
              </h3>
              <p className="text-[11px] text-muted-foreground">
                {step === "select"
                  ? `Step 1 of 2 - Select members`
                  : `Step 2 of 2 - ${selected.length} members selected`}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-xl text-muted-foreground transition-all hover:bg-muted hover:text-foreground active:scale-95"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Step indicator */}
        <div className="flex gap-1.5 px-5 pb-3">
          <div className="h-1 flex-1 rounded-full bg-primary" />
          <div className={cn(
            "h-1 flex-1 rounded-full transition-colors",
            step === "name" ? "bg-primary" : "bg-muted",
          )} />
        </div>

        {step === "select" ? (
          <>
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
              <p className="mt-2 text-[11px] text-muted-foreground/70">
                Select at least 2 members to create a group
              </p>
            </div>

            {/* User list */}
            <div className="custom-scrollbar max-h-56 overflow-y-auto px-3 pb-3">
              {contactUsers.map((user) => {
                const isSelected = selected.includes(user.id)
                return (
                  <button
                    key={user.id}
                    onClick={() => toggleUser(user.id)}
                    className={cn(
                      "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-all",
                      isSelected ? "bg-primary/5" : "hover:bg-muted/60 active:scale-[0.99]",
                    )}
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
              })}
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
                onClick={handleNext}
                disabled={selected.length < 2}
                className={cn(
                  "flex flex-1 items-center justify-center gap-2 rounded-2xl py-3 text-sm font-semibold transition-all active:scale-[0.99]",
                  selected.length >= 2
                    ? "bg-primary text-primary-foreground shadow-md shadow-primary/25 hover:opacity-90"
                    : "bg-muted text-muted-foreground cursor-not-allowed",
                )}
              >
                Next
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </>
        ) : (
          <>
            {/* Group name input */}
            <div className="border-t border-border px-5 py-8">
              <div className="mb-6 flex justify-center">
                <div className="relative">
                  <div className="flex h-24 w-24 items-center justify-center rounded-3xl bg-primary/10 shadow-sm">
                    <Users className="h-10 w-10 text-primary" />
                  </div>
                  <div className="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full bg-primary shadow-sm">
                    <Sparkles className="h-3.5 w-3.5 text-primary-foreground" />
                  </div>
                </div>
              </div>
              <label className="mb-2 block text-sm font-semibold text-foreground">
                Group Name
              </label>
              <input
                type="text"
                placeholder="Enter a name for your group..."
                value={groupName}
                onChange={(e) => setGroupName(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleCreate()}
                autoFocus
                className="h-12 w-full rounded-2xl bg-muted px-4 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
              <div className="mt-3 flex flex-wrap gap-1">
                {selected.map((id) => {
                  const user = availableUsers.find((u) => u.id === id)
                  if (!user) return null
                  return (
                    <div key={id} className="flex items-center gap-1 rounded-full bg-muted px-2 py-0.5 text-[11px] text-muted-foreground">
                      <UserAvatar
                        name={user.name}
                        letter={user.avatar}
                        avatarUrl={user.avatarUrl}
                        size="sm"
                      />
                      {user.name.split(" ")[0]}
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-2 border-t border-border px-5 py-4">
              <button
                onClick={() => setStep("select")}
                className="flex-1 rounded-2xl bg-muted py-3 text-sm font-semibold text-foreground transition-all hover:bg-muted/80 active:scale-[0.99]"
              >
                Back
              </button>
              <button
                onClick={handleCreate}
                disabled={!groupName.trim()}
                className={cn(
                  "flex flex-1 items-center justify-center gap-2 rounded-2xl py-3 text-sm font-semibold transition-all active:scale-[0.99]",
                  groupName.trim()
                    ? "bg-primary text-primary-foreground shadow-md shadow-primary/25 hover:opacity-90"
                    : "bg-muted text-muted-foreground cursor-not-allowed",
                )}
              >
                <Sparkles className="h-4 w-4" />
                Create Group
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
