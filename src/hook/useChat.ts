import { useState, useRef,useCallback } from 'react'
import type { Message } from '@/types/message'
import { ssePost } from '@/service/chat-api'

const useChat = () => {
    const [chatList, setChatList] = useState<Message[]>([]);
    const conversationId = useRef('')
    const isRespondingRef = useRef(false);
    const [isResponding, setIsResponding] = useState(false)

    const handleResponding = useCallback((isResponding: boolean) => {
        setIsResponding(isResponding)
        isRespondingRef.current = isResponding
      }, [])

    const handleSend = async (url: string,
        data: {
            query: string
            [key: string]: any
        },) => {
            handleResponding(true);

            const now = Date.now();
            const questionItem = {
                id: `question-${now}`,
                content: data.query,
                isAnswer: false,
                timestamp: now,
            }

            const responseItem = {
                id: `answer-placeholder-${now}`,
                content: '',
                isAnswer: true,
                timestamp: now,
            }

            setChatList(prev => [...prev, questionItem, responseItem]);

            const { query, files, inputs, ...restData } = data;

            const bodyParams = {
                response_mode: 'streaming',
                conversation_id: conversationId.current,
                // files: getProcessedFiles(files || []),
                query,
                inputs: {},
                // inputs: getProcessedInputs(inputs || {}, formSettings?.inputsForm || []),
                ...restData,
              }
            await ssePost(url, {
                query,
                body: bodyParams,
                onData(chunk:string, isFirstMessage:boolean, info:{ conversationId: string, messageId: string }) {
                    if (info.messageId) {
                        questionItem.id = `question-${info.messageId}`
                        responseItem.id = info.messageId;
                    }
                    if (isFirstMessage && info.conversationId) {
                        conversationId.current = info.conversationId;
                    }
                    responseItem.content += chunk;
                    setChatList(prev => [...prev.slice(0, -1), { ...responseItem }])
                },
                onCompleted() {
                    handleResponding(false);
                    // setChatList(prev => prev.filter(item => item.id !== questionItem.id))
                },
                onError() {
                    handleResponding(false);
                },
            })

    }

    return { chatList, handleSend,currentConversationId: conversationId.current,isResponding }
}

export default useChat
  
// updateCurrentQAOnTree -> setChatTree -> threadMessages -> chatList -> Chat 组件更新
