"use client"

import React from "react"
import { useState, useRef, useEffect } from "react"
import {
  Send,
  MoreVertical,
  Users,
  ArrowLeft,
  Smile,
  ImageIcon,
  Mic,
  UserPlus,
  UserMinus,
  LogOut,
  Info,
} from "lucide-react"
import { cn } from "@/lib/utils"
import type { Conversation, Message } from "@/lib/chat-data"
import { MessageBubble } from "./message-bubble"
import { UserAvatar } from "./user-avatar"

interface ChatWindowProps {
  conversation: Conversation
  onSendMessage: (conversationId: string, content: string) => void
  onBack: () => void
  onOpenGroupInfo: () => void
  onOpenAddMember: () => void
  onOpenRemoveMember: () => void
  onLeaveGroup: (conversationId: string) => void
}

export function ChatWindow({
  conversation,
  onSendMessage,
  onBack,
  onOpenGroupInfo,
  onOpenAddMember,
  onOpenRemoveMember,
  onLeaveGroup,
}: ChatWindowProps) {
  const [input, setInput] = useState("")
  const [showMenu, setShowMenu] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [conversation.messages])

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setShowMenu(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto"
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 96)}px`
    }
  }, [input])

  const handleSend = () => {
    if (!input.trim()) return
    onSendMessage(conversation.id, input.trim())
    setInput("")
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const isOwner = conversation.ownerId === "me"
  const otherMember = conversation.members.find((m) => m.id !== "me")

  // Group messages by date
  const groupedByDate = conversation.messages.reduce<
    { date: string; messages: Message[] }[]
  >((acc, msg) => {
    const dateStr = new Date(msg.timestamp).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    })
    const existing = acc.find((g) => g.date === dateStr)
    if (existing) {
      existing.messages.push(msg)
    } else {
      acc.push({ date: dateStr, messages: [msg] })
    }
    return acc
  }, [])

  return (
    <div className="flex h-full flex-col">
      {/* Header */}
      <div className="relative z-10 flex items-center gap-3 border-b border-border bg-card px-4 py-3 shadow-sm">
        <button
          onClick={onBack}
          className="flex h-8 w-8 items-center justify-center rounded-xl text-muted-foreground transition-all hover:bg-muted hover:text-foreground active:scale-95 lg:hidden"
          aria-label="Back"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>

        <UserAvatar
          name={conversation.name}
          letter={conversation.avatar}
          avatarUrl={conversation.avatarUrl}
          isGroup={conversation.isGroup}
          size="md"
          showOnline={!conversation.isGroup}
          online={otherMember?.status === "online"}
        />

        <div className="min-w-0 flex-1">
          <h2 className="truncate text-sm font-bold text-foreground">
            {conversation.name}
          </h2>
          {conversation.isGroup ? (
            <p className="text-[11px] text-muted-foreground">
              {conversation.members.length} members
              <span className="mx-1 text-muted-foreground/40">|</span>
              {conversation.members.filter((m) => m.status === "online").length} online
            </p>
          ) : (
            <p className="flex items-center gap-1.5 text-[11px]">
              <span
                className={cn(
                  "h-1.5 w-1.5 rounded-full",
                  otherMember?.status === "online" ? "bg-emerald-500" : "bg-muted-foreground/30",
                )}
              />
              <span className="capitalize text-muted-foreground">
                {otherMember?.status === "online" ? "Online" : otherMember?.status || "Offline"}
              </span>
            </p>
          )}
        </div>

        {/* Actions */}
        <div className="relative" ref={menuRef}>
          <button
            onClick={() => setShowMenu(!showMenu)}
            className={cn(
              "flex h-8 w-8 items-center justify-center rounded-xl text-muted-foreground transition-all hover:bg-muted hover:text-foreground active:scale-95",
              showMenu && "bg-muted text-foreground",
            )}
            aria-label="More options"
          >
            <MoreVertical className="h-5 w-5" />
          </button>

          {showMenu && (
            <div className="animate-pop-in absolute right-0 top-full z-50 mt-2 w-52 rounded-2xl border border-border bg-card p-1.5 shadow-xl">
              {conversation.isGroup && (
                <>
                  <MenuItem
                    icon={<Info className="h-4 w-4" />}
                    label="Group Info"
                    onClick={() => { onOpenGroupInfo(); setShowMenu(false) }}
                  />
                  {isOwner && (
                    <>
                      <MenuItem
                        icon={<UserPlus className="h-4 w-4" />}
                        label="Add Member"
                        onClick={() => { onOpenAddMember(); setShowMenu(false) }}
                      />
                      <MenuItem
                        icon={<UserMinus className="h-4 w-4" />}
                        label="Remove Member"
                        onClick={() => { onOpenRemoveMember(); setShowMenu(false) }}
                      />
                    </>
                  )}
                  <div className="my-1 mx-2 border-t border-border" />
                  <MenuItem
                    icon={<LogOut className="h-4 w-4" />}
                    label="Leave Group"
                    variant="destructive"
                    onClick={() => { onLeaveGroup(conversation.id); setShowMenu(false) }}
                  />
                </>
              )}
              {!conversation.isGroup && (
                <MenuItem
                  icon={<Users className="h-4 w-4" />}
                  label="Contact Info"
                  onClick={() => setShowMenu(false)}
                />
              )}
            </div>
          )}
        </div>
      </div>

      {/* Messages */}
      <div className="chat-bg custom-scrollbar flex-1 overflow-y-auto pb-4 pt-2">
        {groupedByDate.map((group) => (
          <div key={group.date}>
            <div className="animate-fade-in flex justify-center py-3">
              <span className="rounded-full bg-foreground/[0.06] px-3 py-1 text-[10px] font-medium text-muted-foreground backdrop-blur-sm">
                {group.date}
              </span>
            </div>
            {group.messages.map((msg, index) => {
              const sender = conversation.members.find(
                (m) => m.id === msg.senderId,
              )
              const prevMsg = group.messages[index - 1] as Message | undefined
              const showAvatar = !prevMsg || prevMsg.senderId !== msg.senderId || prevMsg.type === "system"
              const isLast = index === group.messages.length - 1

              return (
                <MessageBubble
                  key={msg.id}
                  message={msg}
                  sender={sender}
                  isMe={msg.senderId === "me"}
                  isGroup={conversation.isGroup}
                  showAvatar={showAvatar}
                  isLast={isLast}
                />
              )
            })}
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="relative z-10 border-t border-border bg-card px-3 py-2.5">
        <div className="flex items-end gap-1.5">
          <div className="flex items-center gap-0.5">
            <button
              className="flex h-9 w-9 items-center justify-center rounded-xl text-muted-foreground transition-all hover:bg-muted hover:text-foreground active:scale-95"
              aria-label="Add emoji"
            >
              <Smile className="h-5 w-5" />
            </button>
            <button
              className="flex h-9 w-9 items-center justify-center rounded-xl text-muted-foreground transition-all hover:bg-muted hover:text-foreground active:scale-95"
              aria-label="Send image"
            >
              <ImageIcon className="h-5 w-5" />
            </button>
          </div>
          <div className="flex-1">
            <textarea
              ref={textareaRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type a message..."
              rows={1}
              className="max-h-24 min-h-[40px] w-full resize-none rounded-2xl bg-muted px-4 py-2.5 text-sm leading-relaxed text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>
          {input.trim() ? (
            <button
              onClick={handleSend}
              className="animate-scale-in flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-md shadow-primary/25 transition-all hover:opacity-90 active:scale-95"
              aria-label="Send message"
            >
              <Send className="h-4 w-4" />
            </button>
          ) : (
            <button
              className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-2xl text-muted-foreground transition-all hover:bg-muted hover:text-foreground active:scale-95"
              aria-label="Voice message"
            >
              <Mic className="h-5 w-5" />
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

function MenuItem({
  icon,
  label,
  variant = "default",
  onClick,
}: {
  icon: React.ReactNode
  label: string
  variant?: "default" | "destructive"
  onClick: () => void
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm transition-colors",
        variant === "destructive"
          ? "text-destructive hover:bg-destructive/10"
          : "text-foreground hover:bg-muted",
      )}
    >
      <span className={variant === "destructive" ? "" : "text-muted-foreground"}>
        {icon}
      </span>
      {label}
    </button>
  )
}
