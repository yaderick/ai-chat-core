type SSEPostOptions = {
    body?: any
    onData?: (chunk: string, isFirst: boolean) => void
    onCompleted?: () => void
    getAbortController?: (controller: AbortController) => void
    headers?: Record<string, string>
  }

type OnDataCallback = (chunk: string, isFirstMessage: boolean, info?: { conversationId?: string; messageId?: string }) => void
type OnCompletedCallback = () => void

export const handleStream = (
  response: Response,
  onData: OnDataCallback,
  onCompleted?: OnCompletedCallback,
) => {
  if (!response.ok) throw new Error('Network response was not ok')

  const reader = response.body?.getReader()
  const decoder = new TextDecoder('utf-8')
  let buffer = ''
  let isFirstMessage = true

  const read = () => {
    reader?.read().then(({ done, value }) => {
      if (done) {
        onCompleted?.()
        return
      }

      buffer += decoder.decode(value, { stream: true })
      const lines = buffer.split('\n')

      lines.forEach((line, idx) => {
        if (line.startsWith('data: ')) {
          try {
            const dataObj = JSON.parse(line.slice(6))
            if (dataObj.event === 'message' || dataObj.event === 'agent_message') {
              onData(dataObj.answer || '', isFirstMessage, {
                conversationId: dataObj.conversation_id,
                messageId: dataObj.id,
              })
              isFirstMessage = false
            }
          } catch {
            // 如果解析失败，忽略
          }
        }
      })

      buffer = lines[lines.length - 1] // 保留最后一行可能没完整的数据
      read()
    })
  }

  read()
}

  
  export const ssePost = async (url: string, options: SSEPostOptions = {}) => {
    const { body, onData, onCompleted, getAbortController, headers = {} } = options
    const abortController = new AbortController()
    getAbortController?.(abortController)
  
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...headers,
    },
      body: body ? JSON.stringify(body) : undefined,
      signal: abortController.signal,
    })
  
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`)
    }
    return handleStream(res,
      onData,
      onCompleted,
    )

  }
  