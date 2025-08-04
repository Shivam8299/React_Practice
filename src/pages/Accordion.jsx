import React from 'react'

function Accordion({items}) {
  return (
    <div className='px-2 w-full md:w-[500px] rounded-xl bg-gray-100 border m-auto mt-10 h-auto'>
        <div  className='border rounded-xl bg-white shadow-md m-3'>
          {items.map((item, index)=>(
            <div 
            className='p-4 border m-4'
            key={index}>
            <p>{item.title}</p>
            

            </div>
          ))}  
        </div>

    </div>
  )
}

export default Accordion