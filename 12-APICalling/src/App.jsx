import React, { useState } from 'react'
import axios from 'axios'

const App = () => {
  const [data, setData] = useState([])

  const getData = async () => {
    const response = await axios.get('https://picsum.photos/v2/list')
    setData(response.data)
  }

  return (
    <div>
      <button onClick={getData}>Get Data</button>

      <div>
        {data.map((elem) => (
          <h3 key={elem.id}>Hello {elem.id}</h3>
        ))}
      </div>
    </div>
  )
}

export default App
