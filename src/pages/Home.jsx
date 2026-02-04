import React from 'react'
import Avatar from '../assets/Avatar.png'
import Card from '../assets/Card.png'
import Elements from '../components/Elements'
import Transacciones from '../components/Transacciones'
import Menu from '../components/Menu'

function Home(props) {
  console.log(props.edad)
  return (
    <>
      <main className='bg-[#000040] h-full'>

        <div className='fondo'>

          <div>

          <h1 className='text-3xl'>Hello,</h1>
          <p className='text-2xl'>Roberto Prens</p>

          </div>

          <img className='rounded-full' src={Avatar} alt=""/>

          </div>

          <img className='justify-self-center' src={Card} alt="" />

          <Elements />

          <Transacciones />

          <Menu />

      </main>

    </>
  )
}

export default Home