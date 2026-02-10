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
  UserPlus,
  UserMinus,
  LogOut,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { getAvatarColor } from "@/lib/avatar-colors"
import type { Conversation, Message } from "@/lib/chat-data"
import { MessageBubble } from "./message-bubble"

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
  const colors = getAvatarColor(conversation.avatar)

  return (
    <div className="flex h-full flex-col bg-background">
      {/* Header */}
      <div className="flex items-center gap-3 border-b border-border bg-card px-4 py-3">
        <button
          onClick={onBack}
          className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground lg:hidden"
          aria-label="Back"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>

        <div
          className={cn(
            "flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full text-sm font-semibold",
            colors.bg,
            colors.text,
          )}
        >
          {conversation.isGroup ? (
            <Users className="h-4 w-4" />
          ) : (
            conversation.avatar
          )}
        </div>

        <div className="min-w-0 flex-1">
          <h2 className="truncate text-sm font-semibold text-foreground">
            {conversation.name}
          </h2>
          {conversation.isGroup ? (
            <p className="text-xs text-muted-foreground">
              {conversation.members.length} members
            </p>
          ) : (
            <p className="text-xs text-muted-foreground">
              {conversation.members.find((m) => m.id !== "me")?.status ===
              "online"
                ? "Online"
                : "Offline"}
            </p>
          )}
        </div>

        {/* Actions */}
        <div className="relative" ref={menuRef}>
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            aria-label="More options"
          >
            <MoreVertical className="h-5 w-5" />
          </button>

          {showMenu && (
            <div className="absolute right-0 top-full z-50 mt-1 w-48 rounded-xl border border-border bg-card py-1 shadow-lg">
              {conversation.isGroup && (
                <>
                  <button
                    onClick={() => {
                      onOpenGroupInfo()
                      setShowMenu(false)
                    }}
                    className="flex w-full items-center gap-2.5 px-3 py-2 text-sm text-foreground transition-colors hover:bg-muted"
                  >
                    <Users className="h-4 w-4 text-muted-foreground" />
                    Group Info
                  </button>
                  {isOwner && (
                    <>
                      <button
                        onClick={() => {
                          onOpenAddMember()
                          setShowMenu(false)
                        }}
                        className="flex w-full items-center gap-2.5 px-3 py-2 text-sm text-foreground transition-colors hover:bg-muted"
                      >
                        <UserPlus className="h-4 w-4 text-muted-foreground" />
                        Add Member
                      </button>
                      <button
                        onClick={() => {
                          onOpenRemoveMember()
                          setShowMenu(false)
                        }}
                        className="flex w-full items-center gap-2.5 px-3 py-2 text-sm text-foreground transition-colors hover:bg-muted"
                      >
                        <UserMinus className="h-4 w-4 text-muted-foreground" />
                        Remove Member
                      </button>
                    </>
                  )}
                  <div className="my-1 border-t border-border" />
                  <button
                    onClick={() => {
                      onLeaveGroup(conversation.id)
                      setShowMenu(false)
                    }}
                    className="flex w-full items-center gap-2.5 px-3 py-2 text-sm text-destructive transition-colors hover:bg-destructive/10"
                  >
                    <LogOut className="h-4 w-4" />
                    Leave Group
                  </button>
                </>
              )}
              {!conversation.isGroup && (
                <button
                  onClick={() => setShowMenu(false)}
                  className="flex w-full items-center gap-2.5 px-3 py-2 text-sm text-foreground transition-colors hover:bg-muted"
                >
                  <Users className="h-4 w-4 text-muted-foreground" />
                  Contact Info
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-0 py-4">
        {conversation.messages.map((msg, index) => {
          const sender = conversation.members.find(
            (m) => m.id === msg.senderId,
          )
          const prevMsg = conversation.messages[index - 1] as
            | Message
            | undefined
          const showAvatar = !prevMsg || prevMsg.senderId !== msg.senderId

          return (
            <MessageBubble
              key={msg.id}
              message={msg}
              sender={sender}
              isMe={msg.senderId === "me"}
              isGroup={conversation.isGroup}
              showAvatar={showAvatar}
            />
          )
        })}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="border-t border-border bg-card px-4 py-3">
        <div className="flex items-end gap-2">
          <button
            className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            aria-label="Add emoji"
          >
            <Smile className="h-5 w-5" />
          </button>
          <button
            className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            aria-label="Send image"
          >
            <ImageIcon className="h-5 w-5" />
          </button>
          <div className="flex-1">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type a message..."
              rows={1}
              className="max-h-24 min-h-[36px] w-full resize-none rounded-xl bg-muted px-3.5 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
          </div>
          <button
            onClick={handleSend}
            disabled={!input.trim()}
            className={cn(
              "flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl transition-all",
              input.trim()
                ? "bg-primary text-primary-foreground shadow-sm hover:opacity-90"
                : "bg-muted text-muted-foreground",
            )}
            aria-label="Send message"
          >
            <Send className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  )
}
