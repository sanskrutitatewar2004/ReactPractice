import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'

const App = () => {
  const [a, setA] = useState(0)
const [b, setB] = useState(0)

function aChanging(){
  console.log('A ki value change ho rahi haii')
}

function bChanging(){
  console.log('B ki value change ho rahi haii')
}
useEffect(function(){
  aChanging();
  console.log('use effect chal raha hai')
},[a])

  return (
    <div>
      <h1>A is {a}</h1>
      <h2>B is {b}</h2>
      <button onClick={()=>{
        setA(a+1)
      }}>Change A</button>
            <button onClick={()=>{
              setB(b-1)
            }}>Change B</button>

    </div>
  )
}

export default App
