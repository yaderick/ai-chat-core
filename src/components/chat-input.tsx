import { useState } from 'react'
// import { Send } from 'lucide-react'
import { SendIcon,LanguageIcon } from '@/components/icons'

type ChatInputProps = {
  onSend: (value: string) => void
  disabled?: boolean
}

const ChatInput = ({ onSend, disabled }: ChatInputProps) => {
  const [value, setValue] = useState('')

  const handleSend = () => {
    if (!value.trim())
      return
    onSend(value)
    setValue('')
  }

  return (
    <div className="max-w-4xl mx-auto relative">
      <form onSubmit={(e) => { e.preventDefault(); handleSend(); }} className="flex items-center space-x-3">
        <div className="flex-1 relative">
          <textarea
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="输入你的问题..."
            rows={1}
            disabled={disabled}
            className="w-full bg-white border border-slate-300 rounded-2xl py-3.5 pl-4 pr-12 
                     focus:ring-2 focus:ring-blue-500 focus:border-blue-500 
                     outline-none transition-all duration-200 resize-none max-h-48 
                     scrollbar-hide shadow-sm hover:shadow-md
                     disabled:bg-slate-100 disabled:cursor-not-allowed
                     placeholder:text-slate-400"
            style={{ height: 'auto', minHeight: '52px' }}
            onInput={(e) => {
              const target = e.target as HTMLTextAreaElement;
              target.style.height = 'auto';
              target.style.height = `${target.scrollHeight}px`;
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault()
                handleSend()
              }
            }}
          />
          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center space-x-1">
            <button 
              type="button" 
              className="p-1.5 text-slate-400 hover:text-blue-600 rounded-lg hover:bg-blue-50 transition-all duration-200"
              title="Language / Model"
            >
              <LanguageIcon fontSize={18} className="w-5 h-5" />
            </button>
          </div>
        </div>
        <button
          type="submit"
          disabled={!value.trim() || disabled}
          className={`h-[52px] px-4 rounded-2xl flex items-center justify-center transition-all duration-200 shadow-md flex-shrink-0
            ${value.trim() && !disabled 
              ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white hover:from-blue-600 hover:to-blue-700 hover:scale-105 active:scale-95 hover:shadow-lg' 
              : 'bg-slate-200 text-slate-400 cursor-not-allowed'}`}
        >
          <SendIcon fontSize={18} className="w-5 h-5" />
        </button>
      </form>
    </div>
  )
}

export default ChatInput
