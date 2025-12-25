import React from 'react'

function card(props){
    console.log(props.user);
  return (
    <div className='parent'>
     <div className='card'>
      <img src="https://images.unsplash.com/photo-1449034446853-66c86144b0ad?w=620&auto=format&fit=crop&q=60&ixlib=rb-4.1.0" alt="" />
         <h2>I'm {props.user} </h2>
         <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Iste dolore eaque illo dolorem et, sapiente fugiat eligendi optio quis laborum velit soluta distinctio quae sequi ducimus mollitia tempore, libero exercitationem?</p>
         <button>View Profile</button>
       </div>
       </div>
  )
}

export default card
