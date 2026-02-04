import React from 'react'
import Home from '../assets/Home.png'
import Bookmark from '../assets/Bookmark.png'
import Add from '../assets/Add.png'
import Notifications from '../assets/Notifications.png'
import Profile from '../assets/Profile.png'

function Menu() {
  return (
    <div className='flex gap-5 bg-[#383467] w-[400px] rounded-[50px] justify-self-center-safe justify-around items-center p-2 fixed bottom-2'>
        <div>
            <img src={Home} alt="Home" />
        </div>

        <div>
            <img src={Bookmark} alt="Bookmark" />
        </div>

        <div>
            <img src={Add} alt="Add" />
        </div>

        <div>
            <img src={Notifications} alt="Notifications" />
        </div>

        <div>
            <img src={Profile} alt="Profile" />
        </div>
    </div>
  )
}

export default Menu;
