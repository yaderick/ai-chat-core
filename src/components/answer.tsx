import { memo } from 'react'
import BaseContent from './basic-content';

type AnswerProps = {
  content: string
  responding?: boolean
}

const Answer = ({ content, responding }: AnswerProps) => {
  return (
    <div className="flex w-full mb-6 justify-start animate-in fade-in slide-in-from-left-2 duration-300">
      <div className="flex max-w-[85%] md:max-w-[75%] flex-row">
        <div className="flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-full mr-3 bg-gradient-to-br from-purple-500 to-indigo-600 text-white text-xs font-semibold shadow-md ring-2 ring-white">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
          </svg>
        </div>
        
        <div className="flex flex-col items-start">
          <div className="px-4 py-3 rounded-2xl rounded-tl-none bg-white text-slate-800 shadow-md border border-slate-100 hover:shadow-lg transition-shadow duration-200">
            {responding && !content && (
              <div className="flex items-center space-x-2 text-slate-500">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                  <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                  <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                </div>
                <span className="text-sm font-medium">AI 正在思考…</span>
              </div>
            )}

            {!!content && <BaseContent item={{ content }} />}
          </div>
        </div>
      </div>
    </div>
  )
}

export default memo(Answer)
