"use client"

import { useState, useCallback } from "react"
import { ConversationList } from "./conversation-list"
import { ChatWindow } from "./chat-window"
import { EmptyState } from "./empty-state"
import { GroupInfoPanel } from "./group-info-panel"
import { AddMemberModal } from "./add-member-modal"
import { RemoveMemberModal } from "./remove-member-modal"
import { CreateGroupModal } from "./create-group-modal"
import {
  allUsers,
  initialConversations,
  type Conversation,
  type Message,
} from "@/lib/chat-data"
import { useAuth } from "@/components/auth/auth-provider"

type ModalState =
  | { type: "none" }
  | { type: "groupInfo" }
  | { type: "addMember" }
  | { type: "removeMember" }
  | { type: "createGroup" }

export function ChatApp() {
  const { user, logout } = useAuth()
  const [conversations, setConversations] =
    useState<Conversation[]>(initialConversations)
  const [activeId, setActiveId] = useState<string | null>(null)
  const [modal, setModal] = useState<ModalState>({ type: "none" })
  const [mobileShowChat, setMobileShowChat] = useState(false)

  const activeConversation = conversations.find((c) => c.id === activeId)

  const handleSelectConversation = useCallback((id: string) => {
    setActiveId(id)
    setMobileShowChat(true)
    setConversations((prev) =>
      prev.map((c) => (c.id === id ? { ...c, unreadCount: 0 } : c)),
    )
  }, [])

  const handleSendMessage = useCallback(
    (conversationId: string, content: string) => {
      const newMessage: Message = {
        id: `msg-${Date.now()}`,
        senderId: "me",
        content,
        timestamp: new Date(),
        type: "text",
      }
      setConversations((prev) =>
        prev.map((c) =>
          c.id === conversationId
            ? {
                ...c,
                messages: [...c.messages, newMessage],
                lastMessage: content,
                lastMessageTime: new Date(),
              }
            : c,
        ),
      )
    },
    [],
  )

  const handleAddMembers = useCallback(
    (conversationId: string, userIds: string[]) => {
      const newMembers = allUsers.filter((u) => userIds.includes(u.id))
      const systemMsg: Message = {
        id: `sys-${Date.now()}`,
        senderId: "system",
        content: `${newMembers.map((m) => m.name).join(", ")} joined the group`,
        timestamp: new Date(),
        type: "system",
      }
      setConversations((prev) =>
        prev.map((c) =>
          c.id === conversationId
            ? {
                ...c,
                members: [...c.members, ...newMembers],
                messages: [...c.messages, systemMsg],
                lastMessage: systemMsg.content,
                lastMessageTime: new Date(),
              }
            : c,
        ),
      )
    },
    [],
  )

  const handleRemoveMembers = useCallback(
    (conversationId: string, userIds: string[]) => {
      setConversations((prev) =>
        prev.map((c) => {
          if (c.id !== conversationId) return c
          const removedNames = c.members
            .filter((m) => userIds.includes(m.id))
            .map((m) => m.name)
          const systemMsg: Message = {
            id: `sys-${Date.now()}`,
            senderId: "system",
            content: `${removedNames.join(", ")} was removed from the group`,
            timestamp: new Date(),
            type: "system",
          }
          return {
            ...c,
            members: c.members.filter((m) => !userIds.includes(m.id)),
            messages: [...c.messages, systemMsg],
            lastMessage: systemMsg.content,
            lastMessageTime: new Date(),
          }
        }),
      )
    },
    [],
  )

  const handleLeaveGroup = useCallback((conversationId: string) => {
    setConversations((prev) => prev.filter((c) => c.id !== conversationId))
    setActiveId(null)
    setMobileShowChat(false)
  }, [])

  const handleCreateGroup = useCallback(
    (name: string, memberIds: string[]) => {
      const members = [
        allUsers[0],
        ...allUsers.filter((u) => memberIds.includes(u.id)),
      ]
      const firstLetter = name.charAt(0).toUpperCase()
      const newConv: Conversation = {
        id: `group-${Date.now()}`,
        name,
        avatar: firstLetter,
        isGroup: true,
        ownerId: "me",
        members,
        messages: [
          {
            id: `sys-${Date.now()}`,
            senderId: "system",
            content: `Group "${name}" created`,
            timestamp: new Date(),
            type: "system",
          },
        ],
        lastMessage: `Group "${name}" created`,
        lastMessageTime: new Date(),
        unreadCount: 0,
      }
      setConversations((prev) => [newConv, ...prev])
      setActiveId(newConv.id)
      setMobileShowChat(true)
    },
    [],
  )

  const handleBack = useCallback(() => {
    setMobileShowChat(false)
  }, [])

  return (
    <div className="flex h-dvh w-full overflow-hidden bg-background">
      {/* Sidebar */}
      <div
        className={`w-full flex-shrink-0 border-r border-border lg:w-[340px] xl:w-[380px] ${
          mobileShowChat ? "hidden lg:flex" : "flex"
        }`}
      >
        <ConversationList
          conversations={conversations}
          activeId={activeId}
          onSelect={handleSelectConversation}
          onCreateGroup={() => setModal({ type: "createGroup" })}
          currentUser={user}
          onLogout={logout}
        />
      </div>

      {/* Chat area */}
      <div
        className={`min-w-0 flex-1 ${
          !mobileShowChat ? "hidden lg:flex" : "flex"
        }`}
      >
        {activeConversation ? (
          <div className="flex-1">
            <ChatWindow
              conversation={activeConversation}
              onSendMessage={handleSendMessage}
              onBack={handleBack}
              onOpenGroupInfo={() => setModal({ type: "groupInfo" })}
              onOpenAddMember={() => setModal({ type: "addMember" })}
              onOpenRemoveMember={() => setModal({ type: "removeMember" })}
              onLeaveGroup={handleLeaveGroup}
            />
          </div>
        ) : (
          <div className="flex-1">
            <EmptyState />
          </div>
        )}
      </div>

      {/* Modals */}
      {modal.type === "groupInfo" && activeConversation && (
        <GroupInfoPanel
          conversation={activeConversation}
          onClose={() => setModal({ type: "none" })}
        />
      )}

      {modal.type === "addMember" && activeConversation && (
        <AddMemberModal
          conversation={activeConversation}
          availableUsers={allUsers}
          onAdd={handleAddMembers}
          onClose={() => setModal({ type: "none" })}
        />
      )}

      {modal.type === "removeMember" && activeConversation && (
        <RemoveMemberModal
          conversation={activeConversation}
          onRemove={handleRemoveMembers}
          onClose={() => setModal({ type: "none" })}
        />
      )}

      {modal.type === "createGroup" && (
        <CreateGroupModal
          availableUsers={allUsers}
          onCreateGroup={handleCreateGroup}
          onClose={() => setModal({ type: "none" })}
        />
      )}
    </div>
  )
}
