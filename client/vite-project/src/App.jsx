import { useState, useEffect } from 'react'

import './App.css'

function App() {
  const [message, setMessage] = useState(0)

  useEffect(()=>{
    fetch("/api/message")
    .then((res)=> res.json())
    .then((data)=>setMessage(data.message))
    .catch((err)=>{
      console.error("error fetching message", err)
    })
  },[])

  return (
    <>
    <h1>Welcome to Frontend</h1>
    <h2>Data {message}</h2>
    
    </>
  )
}

export default App
