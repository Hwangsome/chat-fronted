"use client"

import { cn } from "@/lib/utils"
import type { Message, User } from "@/lib/chat-data"
import { format } from "date-fns"
import { UserAvatar } from "./user-avatar"
import { Check } from "lucide-react"

interface MessageBubbleProps {
  message: Message
  sender: User | undefined
  isMe: boolean
  isGroup: boolean
  showAvatar: boolean
  isLast: boolean
}

export function MessageBubble({
  message,
  sender,
  isMe,
  isGroup,
  showAvatar,
  isLast,
}: MessageBubbleProps) {
  if (message.type === "system") {
    return (
      <div className="animate-fade-in flex justify-center py-3">
        <span className="rounded-full bg-foreground/5 px-3.5 py-1 text-[11px] text-muted-foreground backdrop-blur-sm">
          {message.content}
        </span>
      </div>
    )
  }

  return (
    <div
      className={cn(
        "flex gap-2 px-4",
        isMe ? "flex-row-reverse" : "flex-row",
        showAvatar ? "mt-3" : "mt-0.5",
        isMe ? "animate-slide-left" : "animate-slide-right",
      )}
    >
      {/* Avatar space */}
      <div className="w-9 flex-shrink-0">
        {showAvatar && !isMe && sender && (
          <UserAvatar
            name={sender.name}
            letter={sender.avatar}
            avatarUrl={sender.avatarUrl}
            size="sm"
          />
        )}
      </div>

      {/* Bubble */}
      <div
        className={cn(
          "flex max-w-[72%] flex-col",
          isMe ? "items-end" : "items-start",
        )}
      >
        {showAvatar && !isMe && isGroup && sender && (
          <span className="mb-1 px-1 text-[11px] font-medium text-muted-foreground">
            {sender.name}
          </span>
        )}
        <div
          className={cn(
            "relative px-3.5 py-2.5 text-[13px] leading-relaxed",
            isMe
              ? cn(
                  "rounded-2xl rounded-tr-md bg-primary text-primary-foreground",
                  "shadow-sm shadow-primary/20",
                )
              : cn(
                  "rounded-2xl rounded-tl-md bg-card text-card-foreground",
                  "shadow-sm ring-1 ring-border/40",
                ),
          )}
        >
          <p className="whitespace-pre-wrap break-words">{message.content}</p>
        </div>
        <div className={cn(
          "mt-1 flex items-center gap-1 px-1",
          isMe ? "flex-row-reverse" : "flex-row",
        )}>
          <span className="text-[10px] text-muted-foreground/60">
            {format(message.timestamp, "HH:mm")}
          </span>
          {isMe && (
            <div className="flex -space-x-1">
              <Check className="h-2.5 w-2.5 text-primary/60" />
              <Check className="h-2.5 w-2.5 text-primary/60" />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
