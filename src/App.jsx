import React, { useEffect, useState } from 'react'
import axios from "axios";

const App = (props) => {

  const [allData, setallData] = useState([])

  const [index, setindex] = useState(2)

  const getData=async ()=>{

    const response=await fetch(`https://picsum.photos/v2/list?page=${index}&limit=20`)
  
    const data=await response.json()

    setallData(data)
  }

  useEffect(function(){
    getData()
  },[index])

  let printdata=<h1 className='text-3xl text-gray-700 font-bold absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'>Loding......</h1>

  if(allData.length>0){
    printdata=allData.map(function(elem,idx){
      return <div key={idx}>
        <a href={elem.url}>
          <div className='h-74 w-60 mt-7 bg-[#9ECFD4] hover:scale-98 justify-center flex flex-col items-center rounded-2xl'>
        <img className='h-44 w-44 object-cover rounded-2xl items-center' src={elem.download_url} alt="" />
        <h1 className='text-xl text-gray-600 mt-5'>{elem.author}</h1>
      </div>
        </a>
      </div>
    })
  }

  return (
    <div className=''>
      <h1 className='h-18 w-full bg-[#016B61] text-white text-4xl font-bold py-2 px-5 tracking-wide'>GALLARY PROJECT</h1>
    <div className='bg-[#70B2B2]'>
      <div className='flex flex-wrap gap-5 ml-4'>
        {printdata}
      </div>
      {allData.length>0 &&(<div className='flex justify-center gap-5 mt-5'>
        <button onClick={()=>{
          if(index>1){
            setindex(index-1)
            setallData([])
          }
        }} className='bg-[#E5E9C5] text-2xl font-bold text-gray-500 cursor-pointer py-3 px-5 rounded-2xl active:scale-95'>Prev</button>
        <button onClick={()=>{
          setallData([])
          setindex(index+1)
        }} className='bg-[#E5E9C5] text-2xl font-bold text-gray-500 cursor-pointer py-3 px-5 rounded-2xl active:scale-95'>Next</button>
    </div>)}
    </div>
    </div>
  )
}

export default App