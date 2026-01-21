import { memo } from 'react'

type QuestionProps = {
  id: string
  content: string
  timestamp?: number
}

const Question = ({ content, timestamp }: QuestionProps) => {
  return (
    <div className="flex w-full mb-6 justify-end animate-in fade-in slide-in-from-right-2 duration-300">
      <div className="flex max-w-[85%] md:max-w-[75%] flex-row-reverse">
        <div className="flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-full ml-3 bg-gradient-to-br from-blue-500 to-blue-600 text-white text-xs font-semibold shadow-md ring-2 ring-white">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
        </div>
        
        <div className="flex flex-col items-end">
          <div className="px-4 py-3 rounded-2xl rounded-tr-none bg-gradient-to-br from-blue-500 to-blue-600 text-white shadow-md hover:shadow-lg transition-shadow duration-200">
            <p className="whitespace-pre-wrap leading-relaxed text-white">{content}</p>
          </div>
          <span className="mt-1.5 text-xs text-slate-500 font-medium">
            {timestamp ? new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
        </div>
      </div>
    </div>
  )
}

export default memo(Question)
