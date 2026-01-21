import type { Message } from '@/types/message'
import Answer from './answer'
import Question from './question'

const Chat = ({ chatList, isResponding }: { chatList: Message[], isResponding: boolean }) => {
    return (
      <div className="flex flex-col max-w-4xl mx-auto min-h-full">
        {chatList.map((item, index) =>
          item.isAnswer ? (
            <Answer
              key={item.id}
              content={item.content}
              responding={index === chatList.length - 1 && isResponding}
              timestamp={item.timestamp}
            />
          ) : (
            <Question
              key={item.id}
              id={item.id}
              content={item.content}
              timestamp={item.timestamp}
            />
          )
        )}
      </div>
    )
  }
  
  export default Chat
  