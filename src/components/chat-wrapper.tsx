import { useMemo, useRef, useCallback, useEffect } from 'react'
import Chat from '@/components/chat'
import useChat from '@/hook/useChat'
import { ChatProvider } from '@/contexts/ChatContext'

import ChatInput from '@/components/chat-input'
const ChatWrapper = () => {
  const chatContextValue = useChat();
  const chatContainerRef = useRef<HTMLElement>(null)
  const userScrolledRef = useRef(false)
  const isAutoScrollingRef = useRef(false)

  const doSend  = (message: string) => {
    const data: any = {
        query: message,
      }
    chatContextValue.handleSend('/api/v1/chat-messages', data)
  }

  const messageList = useMemo(() => {
    console.log('chatList', chatContextValue.chatList)
    return chatContextValue.chatList
  }, [chatContextValue.chatList])

  const handleScrollToBottom = useCallback(() => {
    if (chatContextValue.chatList.length > 0 && chatContainerRef.current && !userScrolledRef.current) {
      isAutoScrollingRef.current = true
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight

      requestAnimationFrame(() => {
        isAutoScrollingRef.current = false
      })
    }
  }, [chatContextValue.chatList.length])

  // 监听内容变化，自动滚动到底部
  useEffect(() => {
    handleScrollToBottom()
  }, [chatContextValue.chatList, chatContextValue.isResponding, handleScrollToBottom])

  // 检测用户手动滚动
  useEffect(() => {
    const container = chatContainerRef.current
    if (!container) return

    const handleScroll = () => {
      if (isAutoScrollingRef.current) {
        return
      }

      const { scrollTop, scrollHeight, clientHeight } = container
      const isNearBottom = scrollHeight - scrollTop - clientHeight < 100

      // 如果用户滚动到底部附近，重置 userScrolledRef
      if (isNearBottom) {
        userScrolledRef.current = false
      } else {
        userScrolledRef.current = true
      }
    }

    container.addEventListener('scroll', handleScroll)
    return () => {
      container.removeEventListener('scroll', handleScroll)
    }
  }, [])

  return (
    <ChatProvider value={chatContextValue}>
      <div className="h-screen bg-slate-100">
        <div 
          className="flex flex-col h-full transition-all overflow-hidden"
          style={{
            background: 'linear-gradient(90deg, #c0cdfa, #c4def3 47%, #c6ffd2)',
            boxShadow: '0 0 17px 1px rgba(79, 113, 163, 0.5)',
          }}
        >
          {/* Chat Messages */}
          <main 
            ref={chatContainerRef}
            className="flex-1 overflow-y-auto px-4 md:px-8 py-6 scroll-smooth"
          >
            <Chat chatList={messageList} isResponding={chatContextValue.isResponding} />
          </main>

          {/* Input Area */}
          <footer className="p-4 md:p-6 backdrop-blur-sm">
            <ChatInput
              onSend={doSend}
              disabled={chatContextValue.isResponding}
            />
          </footer>
        </div>
      </div>
    </ChatProvider>
  )
}

export default ChatWrapper;