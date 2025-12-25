import React, { useState } from 'react'

const App = () => {

  const [num, setNum] = useState(0)

  function increaseNum() {
    setNum(num+1)
  }
  function decreaseNum() {
    setNum(num-1)
  }
  function jump5Num() {
    setNum(num+5)
  }

  const [n ,setN]=useState([10,20,30])

  const btnClicked=()=>{
    const newNum=[...n]
    newNum.push(99)
    setN(newNum)
  }

 const [user,setUser]=useState({user:'sanskruti',age:21})

 const btnclicked=()=>{
  setUser(prev=>({...prev,age:22}))
 }

 const [a,setA]=useState(10)

const btn=()=>{
  setA(prev=>(prev+1))
  setA(prev=>(prev+1))
  setA(prev=>(prev+1))
  setA(prev=>(prev+1))
}
  return (
    <div>
      <h1>{num}</h1>
      <button onClick={increaseNum}>increase</button>
      <button onClick={decreaseNum}>decrease</button>
      <button onClick={jump5Num}>Increases by 5</button>
      

      <div>
         <h1>{n}</h1>
        <button onClick={btnClicked}>NumberAdd</button>
      </div>
      <div>
         <h1>{user.user},{user.age}</h1>
        <button onClick={btnclicked}>Click me </button>
      </div>

    <div>
         <h1>{a}</h1>
        <button onClick={btn}>Click here</button>
      </div>
    </div>
       
  )
}

export default App