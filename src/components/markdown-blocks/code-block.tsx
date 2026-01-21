import { memo } from 'react'
import SyntaxHighlighter from 'react-syntax-highlighter'
import { atomOneLight } from 'react-syntax-highlighter/dist/esm/styles/hljs'
import ReactECharts from 'echarts-for-react'
// import Mermaid from './mermaid';
import SelectBlock from './select-block'
import { useChatContext } from '@/contexts/ChatContext'

// 检测 JSON 字符串是否完整
const isCompleteJSON = (str: string): boolean => {
  const trimmed = str.trim()
  if (!trimmed) return false
  
  // 检查是否以 { 或 [ 开头
  const startsWithObject = trimmed.startsWith('{')
  const startsWithArray = trimmed.startsWith('[')
  
  if (!startsWithObject && !startsWithArray) {
    return false
  }
  
  // 检查括号是否匹配
  let depth = 0
  let inString = false
  let escapeNext = false
  
  for (let i = 0; i < trimmed.length; i++) {
    const char = trimmed[i]
    
    if (escapeNext) {
      escapeNext = false
      continue
    }
    
    if (char === '\\') {
      escapeNext = true
      continue
    }
    
    if (char === '"' && !escapeNext) {
      inString = !inString
      continue
    }
    
    if (inString) continue
    
    if (char === '{' || char === '[') {
      depth++
    } else if (char === '}' || char === ']') {
      depth--
      if (depth < 0) return false
    }
  }
  
  // 括号匹配且不在字符串中
  return depth === 0 && !inString
}

// Loading 组件
const LoadingState = ({ message = '加载中...' }: { message?: string }) => (
  <div className="my-3 p-4 bg-slate-50 border border-slate-200 rounded-lg">
    <div className="flex items-center space-x-3">
      <div className="flex space-x-1">
        <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
        <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
        <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
      </div>
      <span className="text-sm text-slate-600 font-medium">{message}</span>
    </div>
  </div>
)

const CodeBlock = memo(({ inline, className, children }: any) => {
  const match = /language-(\w+)/.exec(className || '')
  const language = match?.[1]
  const content = String(children).trim()
  
  // 使用 Context 获取完整的聊天上下文
  let chatContext: ReturnType<typeof useChatContext> | null = null
  try {
    chatContext = useChatContext()
  } catch (error) {
    // 如果不在 ChatProvider 中，chatContext 为 null
    // 这在开发环境中会有警告，但在生产环境中不会影响功能
  }

  if (inline || !language) {
    return <code>{children}</code>
  }

  // echarts：要求完整 JSON
  if (language === 'echarts') {
    // 检查 JSON 是否完整
    if (!isCompleteJSON(content)) {
      return <LoadingState message="正在加载图表配置..." />
    }
    
    try {
      const option = JSON.parse(content)
      return <ReactECharts option={option} style={{ height: 300 }} />
    } catch (error) {
      return (
        <div className="my-3 p-3 bg-red-50 border border-red-200 rounded-lg">
          <div className="text-sm text-red-600">
            ECharts 配置格式错误: {error instanceof Error ? error.message : 'Unknown error'}
          </div>
        </div>
      )
    }
  }

  // mermaid
//   if (language === 'mermaid') {
//     return <Mermaid code={content} />
//   }

if (language === 'select') {
    // 检查 JSON 是否完整
    if (!isCompleteJSON(content)) {
      return <LoadingState message="正在加载选择框配置..." />
    }
    
    try {
      const config = JSON.parse(content)
      return (
        <SelectBlock
          {...config}
          onChange={(value: any) => {
            console.log('select value:', value)
            // 调用接口发送选中的值
            if (value && chatContext) {
              const data: any = {
                query: value,
                ...(config.data || {}), // 支持从 config 中传递额外的数据
              }
              // 支持从 config 中配置 API URL，默认为 '/api/v1/chat-messages'
              const apiUrl = config.apiUrl || '/api/v1/chat-messages'
              chatContext.handleSend(apiUrl, data).catch((error) => {
                console.error('Failed to send message:', error)
              })
            } else if (value && !chatContext) {
              console.warn('ChatContext is not available. Make sure CodeBlock is used within ChatProvider.')
            }
          }}
        />
      )
    } catch (error) {
      return (
        <div className="my-3 p-3 bg-red-50 border border-red-200 rounded-lg">
          <div className="text-sm text-red-600">
            选择框配置格式错误: {error instanceof Error ? error.message : 'Unknown error'}
          </div>
        </div>
      )
    }
  }

  // button：渲染按钮列表
  if (language === 'button') {
    // 检查 JSON 是否完整
    if (!isCompleteJSON(content)) {
      return <LoadingState message="正在加载按钮配置..." />
    }
    
    try {
      const buttons = JSON.parse(content)
      // 检查是否是数组格式
      if (!Array.isArray(buttons)) {
        throw new Error('Button content must be an array')
      }
      
      const handleButtonClick = (button: { text: string; action: string; [key: string]: any }) => {
        console.log('button clicked:', button)
        if (chatContext) {
          const data: any = {
            query: button.text,
            ...(button.data || {}), // 支持从 button 中传递额外的数据
          }
          // 支持从 button 中配置 API URL，默认为 '/api/v1/chat-messages'
          const apiUrl = button.apiUrl || '/api/v1/chat-messages'
          chatContext.handleSend(apiUrl, data).catch((error) => {
            console.error('Failed to send message:', error)
          })
        } else {
          console.warn('ChatContext is not available. Make sure CodeBlock is used within ChatProvider.')
        }
      }

      return (
        <div className="flex flex-wrap gap-3 my-3">
          {buttons.map((button: { text: string; action: string; [key: string]: any }, index: number) => {
            const isPrimary = button.action === 'submit' || button.action === 'confirm'
            const isCancel = button.action === 'cancel'
            
            return (
              <button
                key={index}
                onClick={() => handleButtonClick(button)}
                className={`
                  relative px-5 py-2.5 rounded-lg font-medium text-sm
                  transition-all duration-200 ease-in-out
                  transform hover:scale-[1.02] active:scale-[0.98]
                  focus:outline-none focus:ring-2 focus:ring-offset-2
                  ${
                    isPrimary
                      ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-md hover:shadow-lg focus:ring-blue-500'
                      : isCancel
                      ? 'bg-white text-slate-700 border-2 border-slate-300 hover:bg-slate-50 hover:border-slate-400 shadow-sm hover:shadow-md focus:ring-slate-400'
                      : 'bg-slate-100 text-slate-700 border border-slate-200 hover:bg-slate-200 hover:border-slate-300 shadow-sm hover:shadow-md focus:ring-slate-400'
                  }
                `}
              >
                {button.text}
              </button>
            )
          })}
        </div>
      )
    } catch (error) {
      return (
        <div className="my-3 p-3 bg-red-50 border border-red-200 rounded-lg">
          <div className="text-sm text-red-600">
            按钮配置格式错误: {error instanceof Error ? error.message : 'Unknown error'}
          </div>
        </div>
      )
    }
  }

  // default: code highlight
  return (
    <div className="my-4 rounded-lg overflow-hidden shadow-sm border border-slate-200 bg-slate-50">
      <div className="flex items-center justify-between px-4 py-2 bg-white border-b border-slate-200">
        <span className="text-xs font-medium text-slate-500 uppercase">{language || 'code'}</span>
        <button
          onClick={() => {
            navigator.clipboard.writeText(content)
          }}
          className="text-xs text-slate-500 hover:text-slate-700 transition-colors"
          title="复制代码"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
          </svg>
        </button>
      </div>
      <SyntaxHighlighter 
        language={language} 
        style={atomOneLight}
        customStyle={{
          margin: 0,
          padding: '1rem',
          background: 'transparent',
        }}
        PreTag="div"
      >
        {content}
      </SyntaxHighlighter>
    </div>
  )
})

export default CodeBlock
