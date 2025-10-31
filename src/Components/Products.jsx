import React from 'react'
import data from '../Data/Products.json'

function Products() {
  return (
    <>
     <div className=' grid grid-cols-3 p-10 pl-50'>
        { 
data.map((items)=>{
    return(
     
         <div className=' rounded-sm border-1 w-75 border-[#443627] bg-[#fbfafa] hover:scale-102 mb-5 ' >
   
    <div className=''>
         <img className='size-75 object-cover rounded-sm' src={items.image} alt="productimage" />
    </div>

    <h1 className='text-3xl font-bold  ml-2 text-[#443627] '>{items.name}</h1>

    <p className='w-70  ml-2 text-[#443627]  font-normal'>{items.description}</p>
     
     <div className='flex'>
        <h2 className='text-2xl mt-1  ml-2 font-bold text-[#443627]'>{items.price}</h2>
     <button className='h-8  ml-5 rounded-full w-25 mt-2 bg-[#443627] text-white  border-2 border-[#443627] cursor-pointer hover:scale-105'>{items.status}</button>
     </div>

     <button className='h-10 w-65 mt-2 ml-5  bg-white text-[#443627]  border-2 border-[#443627]  hover:bg-[#443627] hover:text-white hover:border-2 hover:border-white font-medium cursor-pointer hover:scale-105 rounded-sm mb-2'>Add to Cart</button>
     
     </div> 
    )
})
     }
     </div>
    </>
  )
}

export default Products
