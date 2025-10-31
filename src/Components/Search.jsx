import React from 'react'

function Search() {
  return (
    <>
    <div className='h-15 w-full  flex mt-5 justify-around '>
        <input className='h-12 w-200 border-2 border-[#443627] pl-5 ml-10 
         ' type="text" placeholder='search your favourite'/>

         <button className='h-12 w-50 ml-50 bg-white text-[#443627]  border-2 border-[#443627]  hover:bg-[#443627] hover:text-white hover:border-2 hover:border-white font-semibold cursor-pointer uppercase hover:scale-105'>
        Categories
    </button>
    </div>
      
    </>
  )
}

export default Search
