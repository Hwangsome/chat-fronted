export interface User {
  id: string
  name: string
  avatar: string
  avatarUrl: string
  status: "online" | "offline" | "away"
}

export interface Message {
  id: string
  senderId: string
  content: string
  timestamp: Date
  type: "text" | "system" | "image"
}

export interface Conversation {
  id: string
  name: string
  avatar: string
  avatarUrl?: string
  isGroup: boolean
  members: User[]
  messages: Message[]
  lastMessage?: string
  lastMessageTime?: Date
  unreadCount: number
  ownerId?: string
  pinned?: boolean
}

export const allUsers: User[] = [
  { id: "me", name: "Me", avatar: "M", avatarUrl: "/avatars/me.jpg", status: "online" },
  { id: "u1", name: "Alice Wang", avatar: "A", avatarUrl: "/avatars/alice.jpg", status: "online" },
  { id: "u2", name: "Bob Chen", avatar: "B", avatarUrl: "/avatars/bob.jpg", status: "offline" },
  { id: "u3", name: "Charlie Li", avatar: "C", avatarUrl: "/avatars/charlie.jpg", status: "online" },
  { id: "u4", name: "Diana Zhang", avatar: "D", avatarUrl: "/avatars/diana.jpg", status: "away" },
  { id: "u5", name: "Eric Liu", avatar: "E", avatarUrl: "/avatars/eric.jpg", status: "online" },
  { id: "u6", name: "Fiona Wu", avatar: "F", avatarUrl: "/avatars/fiona.jpg", status: "offline" },
  { id: "u7", name: "George Huang", avatar: "G", avatarUrl: "/avatars/george.jpg", status: "online" },
  { id: "u8", name: "Helen Sun", avatar: "H", avatarUrl: "/avatars/helen.jpg", status: "away" },
  { id: "u9", name: "Ivan Zhao", avatar: "I", avatarUrl: "/avatars/ivan.jpg", status: "online" },
  { id: "u10", name: "Jenny Xu", avatar: "J", avatarUrl: "/avatars/jenny.jpg", status: "offline" },
]

const now = new Date()
const mins = (n: number) => new Date(now.getTime() - n * 60000)

export const initialConversations: Conversation[] = [
  {
    id: "c1",
    name: "Alice Wang",
    avatar: "A",
    avatarUrl: "/avatars/alice.jpg",
    isGroup: false,
    members: [allUsers[0], allUsers[1]],
    unreadCount: 2,
    pinned: true,
    lastMessage: "Have you seen the new design mockup?",
    lastMessageTime: mins(3),
    messages: [
      { id: "m1", senderId: "u1", content: "Hey! How are you doing?", timestamp: mins(60), type: "text" },
      { id: "m2", senderId: "me", content: "Doing great! Just finished the project.", timestamp: mins(55), type: "text" },
      { id: "m3", senderId: "u1", content: "That's awesome! Can you share it with me?", timestamp: mins(50), type: "text" },
      { id: "m4", senderId: "me", content: "Sure, I'll send it over in a bit.", timestamp: mins(45), type: "text" },
      { id: "m5", senderId: "u1", content: "By the way, the team meeting is at 3pm today. Don't forget!", timestamp: mins(10), type: "text" },
      { id: "m6", senderId: "me", content: "Got it, I'll be there. Thanks for the reminder!", timestamp: mins(7), type: "text" },
      { id: "m7", senderId: "u1", content: "Have you seen the new design mockup?", timestamp: mins(3), type: "text" },
    ],
  },
  {
    id: "c2",
    name: "Dev Team",
    avatar: "D",
    isGroup: true,
    ownerId: "me",
    pinned: true,
    members: [allUsers[0], allUsers[1], allUsers[2], allUsers[3], allUsers[4]],
    unreadCount: 5,
    lastMessage: "Charlie: PR has been merged!",
    lastMessageTime: mins(8),
    messages: [
      { id: "m8", senderId: "system", content: "Group 'Dev Team' was created", timestamp: mins(1440), type: "system" },
      { id: "m9", senderId: "u2", content: "Good morning everyone!", timestamp: mins(120), type: "text" },
      { id: "m10", senderId: "me", content: "Morning! Ready for today's standup?", timestamp: mins(115), type: "text" },
      { id: "m11", senderId: "u3", content: "I just pushed the latest changes to the feature branch.", timestamp: mins(100), type: "text" },
      { id: "m12", senderId: "u1", content: "Looks good! Let me review the code now.", timestamp: mins(90), type: "text" },
      { id: "m13", senderId: "u4", content: "I found a small bug in the login flow. The token expires too quickly.", timestamp: mins(60), type: "text" },
      { id: "m14", senderId: "me", content: "Thanks Diana, I'll fix it right away. Should be a quick patch.", timestamp: mins(55), type: "text" },
      { id: "m15", senderId: "u2", content: "Nice catch! Let's also add some unit tests for that.", timestamp: mins(30), type: "text" },
      { id: "m16", senderId: "u3", content: "PR has been merged!", timestamp: mins(8), type: "text" },
    ],
  },
  {
    id: "c3",
    name: "Bob Chen",
    avatar: "B",
    avatarUrl: "/avatars/bob.jpg",
    isGroup: false,
    members: [allUsers[0], allUsers[2]],
    unreadCount: 0,
    lastMessage: "See you tomorrow!",
    lastMessageTime: mins(120),
    messages: [
      { id: "m17", senderId: "u2", content: "Hey, are you free for lunch today?", timestamp: mins(180), type: "text" },
      { id: "m18", senderId: "me", content: "Sure! Where should we go?", timestamp: mins(175), type: "text" },
      { id: "m19", senderId: "u2", content: "How about that new ramen place downtown?", timestamp: mins(170), type: "text" },
      { id: "m20", senderId: "me", content: "Sounds great! I've been wanting to try it.", timestamp: mins(165), type: "text" },
      { id: "m21", senderId: "u2", content: "See you tomorrow!", timestamp: mins(120), type: "text" },
    ],
  },
  {
    id: "c4",
    name: "Project Alpha",
    avatar: "P",
    isGroup: true,
    ownerId: "me",
    members: [allUsers[0], allUsers[5], allUsers[6], allUsers[7]],
    unreadCount: 3,
    lastMessage: "Fiona: Deadline is next Friday",
    lastMessageTime: mins(30),
    messages: [
      { id: "m22", senderId: "system", content: "Group 'Project Alpha' was created", timestamp: mins(2000), type: "system" },
      { id: "m23", senderId: "u5", content: "Team, let's discuss the Q2 roadmap.", timestamp: mins(200), type: "text" },
      { id: "m24", senderId: "me", content: "I've prepared the slides for the presentation.", timestamp: mins(195), type: "text" },
      { id: "m25", senderId: "u6", content: "Great, let's review them together before the meeting.", timestamp: mins(180), type: "text" },
      { id: "m26", senderId: "u7", content: "I'll join the call in 5 minutes. Just wrapping up something.", timestamp: mins(60), type: "text" },
      { id: "m27", senderId: "u6", content: "Deadline is next Friday", timestamp: mins(30), type: "text" },
    ],
  },
  {
    id: "c5",
    name: "Diana Zhang",
    avatar: "D",
    avatarUrl: "/avatars/diana.jpg",
    isGroup: false,
    members: [allUsers[0], allUsers[4]],
    unreadCount: 1,
    lastMessage: "Can you review my code?",
    lastMessageTime: mins(45),
    messages: [
      { id: "m28", senderId: "u4", content: "Hi! I need some help with the API integration.", timestamp: mins(90), type: "text" },
      { id: "m29", senderId: "me", content: "Sure, what's the issue?", timestamp: mins(85), type: "text" },
      { id: "m30", senderId: "u4", content: "The authentication endpoint returns 401 intermittently.", timestamp: mins(80), type: "text" },
      { id: "m31", senderId: "me", content: "Try refreshing the token first. Also check the expiry config.", timestamp: mins(75), type: "text" },
      { id: "m32", senderId: "u4", content: "That worked! But now I have a new issue...", timestamp: mins(50), type: "text" },
      { id: "m33", senderId: "u4", content: "Can you review my code?", timestamp: mins(45), type: "text" },
    ],
  },
  {
    id: "c6",
    name: "Weekend Plans",
    avatar: "W",
    isGroup: true,
    ownerId: "u8",
    members: [allUsers[0], allUsers[8], allUsers[9], allUsers[3]],
    unreadCount: 0,
    lastMessage: "Helen: Let's meet at 10am",
    lastMessageTime: mins(300),
    messages: [
      { id: "m34", senderId: "u8", content: "Anyone free this weekend?", timestamp: mins(400), type: "text" },
      { id: "m35", senderId: "u9", content: "I'm available on Saturday!", timestamp: mins(380), type: "text" },
      { id: "m36", senderId: "me", content: "Count me in! What are we doing?", timestamp: mins(370), type: "text" },
      { id: "m37", senderId: "u3", content: "How about hiking? The weather should be nice.", timestamp: mins(350), type: "text" },
      { id: "m38", senderId: "u8", content: "Let's meet at 10am", timestamp: mins(300), type: "text" },
    ],
  },
]
