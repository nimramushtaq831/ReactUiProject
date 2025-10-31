import React from 'react'
// import logo from './assets/lunimra.png'

export default function Navbar() {
  return (
    <>
<div className= 'bg-[#443627] h-20 w-full flex justify-between items-center  border-1 border-white fixed' >
     {/* <div>  <img className='h-20 w-auto' src={logo} alt="logo" /></div> */}
       <h1 className='text-4xl text-white pl-5  font-extrabold italic '>Lunéra</h1>
       <div className=' text-white pr-5 flex justify-around content-center gap-10 ' >
       <a href="#">Shop</a>
       <a href="#">Our Story</a>
       <a href="#">Content</a>
       <a href="#">Blog</a>
</div>

</div>
    </>
  )
}
