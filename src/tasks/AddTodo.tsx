import { useState, type FormEvent } from 'react'
import { useAppDispatch } from '../hooks/useStote'
import { add } from '../todoSlicer/todoSlice'
import './AddTodo.css'

function AppTodo() {
  const [getTodo,setGet]=useState('')
  const dispatch = useAppDispatch()


  function submitLogic(e:FormEvent<HTMLFormElement>){
    e.preventDefault()
    dispatch(add(getTodo))
    setGet('')
    
  }
  
  return (
    <>
        <form onSubmit={submitLogic} style={{backgroundColor:'white',padding:'30px'}}>
            <input type="text" value={getTodo} onChange={(e)=>setGet(e.target.value)}/>
            <button type='submit' style={{backgroundColor:'skyblue'}}>submit</button>
        </form>
    {console.log()}
    </>
  )
}

export default AppTodo
