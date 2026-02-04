import React from 'react'
import Transacciones from '../components/Transacciones'
import Menu from '../components/Menu'
import Schedule from '../assets/Schedule.png'
import { Link } from 'react-router-dom'

export default function Analyze() {
  return (
    <>
     <main className='bg-[#000040] h-full'>

        <div className='fondo'>  
        </div>
        <div className=' text-white flex justify-center align-center'>
                <Link to='/' className='flex items-center'>
                        <h1 className='pr-[120px] text-[30px]'>
                            {"<"}
                        </h1>
                         <h1 className=' pr-[120px] text-3xl justify-self-center text-white '>Analyze</h1> 
                </Link >


                
            </div>

        <div className='flex justify-end mt-[15px] text-white'>
        <p >oct-nov</p> <span className='rotate-180 font-bold mx-[10px]'>{"^"}</span>

                </div>

        <img className='justify-self-center' src={Schedule} alt="" />

        <p className='text-[20px] justify-self-center mt-5 text-white'>Total balance</p>
        <h1 className='text-3xl justify-self-center text-white '>$1.924,35</h1> 

    <Transacciones />
      <Menu />

    <div>
    </div>
    </main>


    </>
  )
}

