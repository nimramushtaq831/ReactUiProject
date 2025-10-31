import React from 'react'
import headerimg from '../assets/header.jpg';
import { TypeAnimation } from 'react-type-animation';

function Header() {
  return (
    <>
    <div >
    <img className='h-[100vh] w-[100vw] ' src={headerimg} alt="header image" />
<div className='text-5xl font-bold absolute inset-0 content-center pl-[35vw] text-white italic '>
<TypeAnimation
            sequence={[   
              "Timeless...",
              2000, 
              " Elegant... ",
              2000,   
              "You..." ,
              2000,         
            ]}
            wrapper="span"
            speed={20}
            style={{ fontSize: "2em", display: "inline-block" }}
            repeat={Infinity}
          />
</div>
    {/* <h1 className='text-8xl font-bold absolute inset-0 content-center pl-[15vw] text-white'>Luxury in Every Second.</h1> */}

    <p className='text-2xl absolute inset-0 pt-110 pl-[18vw] text-white'><i><b>Lunéra</b> </i>brings you Elegant timepieces crafted to reflect timeless beauty and modern grace.</p>

    <button className='h-13 w-60 bg-white text-[#443627] absolute inset-0 mt-125 ml-160 border-2 border-[#443627] rounded-full hover:bg-[#443627] hover:text-white hover:border-2 hover:border-white font-semibold cursor-pointer hover:scale-105'>
        Explore More
    </button>
    </div>
    </>
  )
}

export default Header
