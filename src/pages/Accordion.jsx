// import React, { useState } from 'react'

// function Accordion({items}) {
//   const [openIndex, setOpenIndex] = useState('')
//   let showContent = (val)=>{
//     setOpenIndex(val === openIndex ? null : val)
//   }
//   return (
//     <div className='px-2 w-full md:w-[500px] rounded-xl bg-gray-100 border m-auto mt-10 h-auto'>
//         <div  className='border rounded-xl bg-white shadow-md m-3'>
//           {items.map((item, index)=>(
//             <div 
//             className='border rounded m-4 px-4 py-3'
//             key={index}>
//             <div className='flex justify-between'>
//               <p>{item.title}</p>
//             <button onClick={()=>showContent(index)}  className='cursor-pointer'>{openIndex ===index ? '➖' : '➕'}</button>
//             </div>
//             {openIndex === index && <p className='mt-2'>{item.content}</p>}
//             </div>
//           ))}  
//         </div>

//     </div>
//   )
// }

// export default Accordion
import React, { useState } from 'react'

function Accordion({ items }) {
  const [openIndex, setOpenIndex] = useState('')

  let showContent = (val) => {
    setOpenIndex(val === openIndex ? null : val)
  }

  return (
    <div className='px-4 w-full md:w-[600px] rounded-xl bg-gradient-to-r from-purple-100 to-pink-100 border m-auto mt-12 shadow-md'>
      <div className='border rounded-xl bg-white shadow-md m-4'>
        {items.map((item, index) => (
          <div
            className='border rounded-xl m-4 px-6 py-4 bg-white hover:shadow-sm transition-shadow duration-300'
            key={index}
          >
            <div
              className='flex justify-between items-center cursor-pointer text-lg font-semibold text-gray-800'
              onClick={() => showContent(index)}
            >
              <p>{item.title}</p>
              <button
                className='text-2xl text-purple-500 hover:text-purple-700 transition-transform duration-200'
              >
                {openIndex === index ? '➖' : '➕'}
              </button>
            </div>
            {openIndex === index && (
              <p className='mt-3 text-gray-700 leading-relaxed'>
                {item.content}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default Accordion
