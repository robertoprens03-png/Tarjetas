import React from 'react'
import Analyze from '../assets/Analyze.png'
import Calender from '../assets/Calendar.png'
import Document from '../assets/Document.png'
import Collect from '../assets/Collect.png'
import { Link } from 'react-router-dom'

function Elements() {
  return (
    <div className='flex justify-center gap-4 mt-5 text-white'>

    <Link to='/Analyze'>
      <div className='elementos'>
        <img src={Analyze} alt="" />
        <p>Analyze</p>
      </div>
    </Link>

      <div className='elementos'>
        <img src={Calender} alt="" />
        <p>Calendar</p>
      </div>

      <div className='elementos'>
        <img src={Document} alt="" />
        <p>Document</p>   
      </div>

      <div className='elementos'>
        <img src={Collect} alt="" />
        <p>Collect</p>
      </div>

    </div>
  )
}

export default Elements
