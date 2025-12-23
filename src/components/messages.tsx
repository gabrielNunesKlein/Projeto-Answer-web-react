import { useParams } from 'react-router-dom'
import { Message } from './message'
import { useSuspenseQuery } from '@tanstack/react-query'
import { getRoomMessages } from '../http/get-room-messages'
import { useMessageWebSockets } from '../hooks/use-messages-websockets'

export default function Messages() {

    const { roomId } = useParams()

    if(!roomId){
        throw new Error("Messages id not informed")
    }

    const { data } = useSuspenseQuery({
        queryKey: ['messages', roomId],
        queryFn: () => getRoomMessages({ roomId })
    })

    useMessageWebSockets({ roomId })

    const sortedMessages = data.messages.sort((a, b) => {
        return b.amountOfReactions - a.amountOfReactions
    })

    return (
        <ol className='list-decimal list-inside px-3 space-y-8'>
            {sortedMessages.map((message) => (
                <Message 
                    key={message.id}
                    messageId={message.id}
                    text={message.text} 
                    amountOfReactions={message.amountOfReactions} 
                    answered={message.answered}
                />
            ))}
            
        </ol>
    )
}
