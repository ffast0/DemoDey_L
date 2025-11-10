import React from 'react'
import { NavbarSimple } from '../components/Navbar'
import { Outlet } from 'react-router-dom'

const Layout = () => {
  return (
    <div
      className="
        min-h-screen
        bg-gray-50 dark:bg-gray-900
        text-gray-900 dark:text-gray-100
        transition-colors duration-300
        flex flex-col
      "
    >
      <NavbarSimple />

      <main className="flex-grow container mx-auto px-4 py-8">
        <Outlet />
      </main>

      <footer className="bg-white dark:bg-gray-800 shadow-inner py-4">
        <div className="container mx-auto text-center text-sm">
          &copy; {new Date().getFullYear()} MultiShop. Все права защищены.
        </div>
      </footer>
    </div>
  )
}

export default Layout
