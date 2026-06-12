import React, { useState, useEffect } from 'react'
import axios from 'axios'
import Card from './Card'
import Button from './Button'

const App = () => {
  const [userData, setUserData] = useState([])
  const [indexNum, setIndexNum] = useState(1)


  const getData = async () => {
    const response = await axios.get(`https://picsum.photos/v2/list?page=${indexNum}&limit=10`)
    setUserData(response.data)
  }

  useEffect(function () {
    getData()
  }, [indexNum])

  let PrintUserData = <h3 className='text-gray-400 text-xs absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-semibold'>Loading...</h3>

  if (userData.length > 0) {
    PrintUserData = userData.map(function (elem, idx) {
      return <div key={idx}>

        <Card elem={elem} />

      </div>
    })
  }
  return (
    <div className="bg-black text-white min-h-screen p-4 flex flex-col">
      <div className='flex flex-wrap gap-3 p-11 flex-1'>
        {PrintUserData}
      </div>
      <div className='flex justify-center items-center gap-4 p-7 mt-auto'>
        <Button indexNum={indexNum} setIndexNum={setIndexNum} />

      </div>
    </div>
  )
}

export default App