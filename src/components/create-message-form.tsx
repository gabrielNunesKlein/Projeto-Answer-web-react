import { ArrowRight } from 'lucide-react'
import { createMessage } from '../http/create-message'
import { useParams } from 'react-router-dom'
import { toast } from 'sonner'

export default function CreateMessageForm() {

  const { roomId } = useParams()


  const createMessageAction = async (data: FormData) => {

    const message = data.get('message')?.toString()
    console.log('AQUI ', message, roomId)

    if(!message || !roomId){
      return
    }

    try {
      await createMessage({ message, roomId })
    } catch {
      toast.error('Falha ao criar menssagem!')
    }
  }

  return (
      <form 
          action={createMessageAction}
          className='flex items-center gap-2 bg-zinc-900 p-2 rounded-xl border border-zinc-800 ring-orange-400 ring-offset-4 ring-offset-zinc-950 focus-within:ring-2'>
          <input 
              type="text" 
              name='message' 
              placeholder='Qual a sua pergunta' 
              autoComplete='off'
              className='flex-1 text-sm bg-transparent mx-2 outline-none placeholder:text-zinc-500 text-zinc-100'
          />
          <button type='submit' className='cursor-pointer hover:bg-orange-500 transition-colors bg-orange-400 text-orange-950 px-3 py-1.5 flex items-center rounded-lg font-medium text-sm'>
              Criar Pergunta
              <ArrowRight className='size-4' />
          </button>

      </form>
  )
}
