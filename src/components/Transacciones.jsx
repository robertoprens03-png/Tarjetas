import React from 'react'
import Dribbble from '../assets/Dribbble.png'
import Amazon from '../assets/Amazon.png'
import Youtube from '../assets/Youtube.png'
import Paypal from '../assets/Paypal.png'


function Transacciones() {
  return (
    <>
    <div className='flex flex-col align-self-center gap-4 mt-5 p-8 text-white pb-[93px]'>

      <div className='flex justify-between'>
        <h1>Transacciones</h1>

        <p>Ver Detalles</p>
      </div>   

      <div className='flex justify-between'>

        <div className='flex gap-2'>
      <img src={Dribbble} alt="" />
      <div className='flex flex-col'>
        <p>Dribbble</p>
        <p>13 jun 25</p>
      </div>
      </div>

      <div>
        <p>-$102,24</p>
        <p>3:24 PM</p>
      </div>
      </div> 

      <div className='flex justify-between'>

        <div className='flex gap-2'>
          <img src={Amazon} alt="" />
          <div className='flex flex-col'>
            <p>Calender</p>
            <p>14 jun 25</p>
      </div>
      </div>

      <div>
        <p>$150,00</p>
        <p>4:00 PM</p>
      </div>
      </div>

      <div className='flex justify-between'>

        <div className='flex gap-2'>
          <img src={Youtube} alt="" />
          <div className='flex flex-col'>
            <p>Document</p>
            <p>15 jun 25</p>
      </div>
      </div>

      <div>
        <p>-$20,00</p>
        <p>6:10 PM</p>
      </div>
      </div>


      <div className='flex justify-between'>
      <div className='flex gap-2'>
      <img src={Paypal} alt="" />
      <div className='flex flex-col'>
        <p>Collect</p>
        <p>16 jun 25</p>
      </div>
      </div>

      <div>
        <p>$800</p>
        <p>7:00 PM</p>
      </div>
      </div>

    </div>
    </>
  )
}

export default Transacciones
