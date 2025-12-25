import React from 'react'

function btnClicked(){
   console.log('button is clicked');
}

function mouseEnter(){
  console.log('Mouse Entered');
}
const App = () => {
  return (
    <div>
      <button  onMouseEnter={mouseEnter} onClick={btnClicked}>Click here</button>

      <input onChange={function(elem){
       console.log(elem.target.value)
      }} type="text" placeholder='Enter ur name' />
    </div>
  )
}

export default App
