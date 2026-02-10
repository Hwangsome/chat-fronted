"use client"

import Image from "next/image"
import { cn } from "@/lib/utils"
import { getAvatarColor } from "@/lib/avatar-colors"
import { Users } from "lucide-react"

interface UserAvatarProps {
  name: string
  letter: string
  avatarUrl?: string
  isGroup?: boolean
  size?: "sm" | "md" | "lg" | "xl"
  showOnline?: boolean
  online?: boolean
}

const sizeMap = {
  sm: "h-8 w-8 text-xs",
  md: "h-10 w-10 text-sm",
  lg: "h-12 w-12 text-base",
  xl: "h-20 w-20 text-2xl",
}

const iconSizeMap = {
  sm: "h-3.5 w-3.5",
  md: "h-4 w-4",
  lg: "h-5 w-5",
  xl: "h-8 w-8",
}

const dotSizeMap = {
  sm: "h-2 w-2 border",
  md: "h-2.5 w-2.5 border-2",
  lg: "h-3 w-3 border-2",
  xl: "h-4 w-4 border-2",
}

export function UserAvatar({
  name,
  letter,
  avatarUrl,
  isGroup = false,
  size = "md",
  showOnline = false,
  online = false,
}: UserAvatarProps) {
  const colors = getAvatarColor(letter)

  return (
    <div className="relative flex-shrink-0">
      {avatarUrl && !isGroup ? (
        <Image
          src={avatarUrl || "/placeholder.svg"}
          alt={name}
          width={80}
          height={80}
          className={cn(
            "rounded-full object-cover ring-2 ring-card",
            sizeMap[size],
          )}
        />
      ) : (
        <div
          className={cn(
            "flex items-center justify-center rounded-full font-semibold shadow-sm",
            sizeMap[size],
            colors.bg,
            colors.text,
          )}
        >
          {isGroup ? (
            <Users className={iconSizeMap[size]} />
          ) : (
            letter
          )}
        </div>
      )}
      {showOnline && online && (
        <span
          className={cn(
            "absolute bottom-0 right-0 rounded-full border-card bg-emerald-500",
            dotSizeMap[size],
          )}
        />
      )}
    </div>
  )
}
