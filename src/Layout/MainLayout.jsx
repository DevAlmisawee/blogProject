import { Outlet } from "react-router";
import Navbar from "../Component/Navbar";
import FloatingAddButton from "../Component/FloatingAddButton";
import React from 'react'
import { useAuth } from "../Component/Hooks/useauthService";
const MainLayout = () => {
  const { loggedIn } = useAuth();

  return (
    <>
    <div className='flex flex-col min-h-screen dark:bg-gray-900 bg-gray-50'>
      <Navbar />
      {loggedIn && <FloatingAddButton />}
      <Outlet />
    </div>
    </>
  )
}

export default MainLayout