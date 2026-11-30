import React from 'react'
import Sidebar from '../components/sidebar'
import { Outlet } from 'react-router-dom'
import { Header } from '../components/Header'

const Home = () => {
  return (
    <div className=' flex'>
        <div>
            <Sidebar/>
        </div>
        <div className=' w-full'>
            <Header/>
            <Outlet/>
        </div>
    </div>
  )
}

export default Home