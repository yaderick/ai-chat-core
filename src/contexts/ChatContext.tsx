import { createContext, useContext, ReactNode } from 'react'
import type { Message } from '@/types/message'

export type ChatContextType = {
  chatList: Message[]
  handleSend: (url: string, data: { query: string; [key: string]: any }) => Promise<void>
  currentConversationId: string
  isResponding: boolean
}

const ChatContext = createContext<ChatContextType | undefined>(undefined)

export const ChatProvider = ({ children, value }: { children: ReactNode; value: ChatContextType }) => {
  return (
    <ChatContext.Provider value={value}>
      {children}
    </ChatContext.Provider>
  )
}

export const useChatContext = () => {
  const context = useContext(ChatContext)
  if (context === undefined) {
    throw new Error('useChatContext must be used within a ChatProvider')
  }
  return context
}
