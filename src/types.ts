export type OrbitBand = 'inner' | 'middle' | 'outer'
export type AttentionState =
  | 'unread'
  | 'waitingYou'
  | 'waitingThem'
  | 'upcoming'
  | 'resolved'
  | 'dormant'

export type StatusFilter = 'waitingYou' | 'followUps' | 'unread' | null

export type Position = {
  x: number
  y: number
}

export type Contact = {
  id: string
  name: string
  firstName: string
  initials: string
  photo: string
  orbit: OrbitBand
  size: number
  position: Position
  state: AttentionState
  unread: number
  lastMessage: string
  lastMessageFrom: 'them' | 'you'
  timestamp: string
  statusLabel: string
  topics: string[]
  cluster?: string
  frequent?: boolean
}

export type LoopItem = {
  contactId: string
  section: 'waitingYou' | 'waitingThem' | 'promised'
  preview: string
  time: string
  action: string
}
