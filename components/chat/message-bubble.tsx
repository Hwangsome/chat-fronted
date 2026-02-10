"use client"

import { cn } from "@/lib/utils"
import { getAvatarColor } from "@/lib/avatar-colors"
import type { Message, User } from "@/lib/chat-data"
import { format } from "date-fns"

interface MessageBubbleProps {
  message: Message
  sender: User | undefined
  isMe: boolean
  isGroup: boolean
  showAvatar: boolean
}

export function MessageBubble({
  message,
  sender,
  isMe,
  isGroup,
  showAvatar,
}: MessageBubbleProps) {
  if (message.type === "system") {
    return (
      <div className="flex justify-center py-2">
        <span className="rounded-full bg-muted px-3 py-1 text-xs text-muted-foreground">
          {message.content}
        </span>
      </div>
    )
  }

  const colors = sender ? getAvatarColor(sender.avatar) : { bg: "bg-muted", text: "text-muted-foreground" }

  return (
    <div
      className={cn(
        "flex gap-2 px-4 py-0.5",
        isMe ? "flex-row-reverse" : "flex-row",
      )}
    >
      {/* Avatar space */}
      <div className="w-8 flex-shrink-0">
        {showAvatar && !isMe && isGroup && sender && (
          <div
            className={cn(
              "flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold",
              colors.bg,
              colors.text,
            )}
          >
            {sender.avatar}
          </div>
        )}
      </div>

      {/* Bubble */}
      <div className={cn("flex max-w-[70%] flex-col", isMe ? "items-end" : "items-start")}>
        {showAvatar && !isMe && isGroup && sender && (
          <span className="mb-0.5 px-1 text-xs font-medium text-muted-foreground">
            {sender.name}
          </span>
        )}
        <div
          className={cn(
            "relative rounded-2xl px-3.5 py-2 text-sm leading-relaxed",
            isMe
              ? "rounded-tr-md bg-primary text-primary-foreground"
              : "rounded-tl-md bg-card text-card-foreground shadow-sm ring-1 ring-border/50",
          )}
        >
          {message.content}
        </div>
        <span className="mt-0.5 px-1 text-[10px] text-muted-foreground/70">
          {format(message.timestamp, "HH:mm")}
        </span>
      </div>
    </div>
  )
}
