import React, { useState } from 'react'
import { BsChevronDown } from 'react-icons/bs'
import { HomeIcon, InboxIcon } from '@heroicons/react/24/outline'
import {Link} from 'react-router-dom'

const Sidebar = () => {
  const [open, setOpen] = useState(true)
  const [catOpen, setCatOpen] = useState(false)

  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-30 flex flex-col bg-white shadow-lg transition-all duration-300
          ${open ? 'w-64' : 'w-16'}
        `}
      >
        <button
          className="self-end m-2 p-1 rounded hover:bg-gray-200"
          onClick={() => setOpen(!open)}
        >
          {open ? '←' : '→'}
        </button>

        {open && (
          <div className="px-4 py-2 text-xl font-bold">
            Dashboard
          </div>
        )}

        {/* Menu */}
        <nav className="flex-1 px-2 space-y-2 overflow-y-auto">
          <a
            href="#"
            className="flex items-center p-2 space-x-3 rounded hover:bg-gray-100"
          >
            <HomeIcon className="w-6 h-6 text-gray-600" />
            {open && <span>Home</span>}
          </a>

          <a
            href="#"
            className="flex items-center p-2 space-x-3 rounded hover:bg-gray-100"
          >
            <InboxIcon className="w-6 h-6 text-gray-600" />
            {open && <span>Inbox</span>}
          </a>

          {/* Expo Mangement with dropdown */}
          <div>
            <button
              onClick={() => setCatOpen(!catOpen)}
              className="flex w-full items-center p-2 space-x-3 rounded hover:bg-gray-100"
            >
              <span className="w-6 h-6 text-gray-600">📂</span>
              {open && (
                <>
                  <span className="flex-1 text-left">Expo Mangement</span>
                  <BsChevronDown
                    className={`w-4 h-4 transform transition-transform ${
                      catOpen ? 'rotate-180' : ''
                    }`}
                  />
                </>
              )}
            </button>

            {/* Dropdown items */}
            {open && catOpen && (
              <div className="ml-8 flex flex-col space-y-1">
                {/* <Link to="/dashboard/addExpoDetails" className="p-2 rounded hover:bg-gray-100">Create Expo Event</Link> */}
                <Link to="addExpoDetails" className="p-2 rounded hover:bg-gray-100">Create Expo Event</Link>  
                <Link to="viewExpoDetails" className="p-2 rounded hover:bg-gray-100">View Expo Events</Link>
              </div>
            )}
          </div>

           {/* Exhibitor Management with dropdown */}

          <div>
            <button
              onClick={() => setCatOpen(!catOpen)}
              className="flex w-full items-center p-2 space-x-3 rounded hover:bg-gray-100"
            >
              <span className="w-6 h-6 text-gray-600">📂</span>
              {open && (
                <>
                  <span className="flex-1 text-left">Exhibitor Management</span>
                  <BsChevronDown
                    className={`w-4 h-4 transform transition-transform ${
                      catOpen ? 'rotate-180' : ''
                    }`}
                  />
                </>
              )}
            </button>

            {/* Dropdown items */}
            {open && catOpen && (
              <div className="ml-8 flex flex-col space-y-1">
                <Link to="addproduct" className="p-2 rounded hover:bg-gray-100">--/</Link>
              </div>
            )}
          </div>

            {/* Schedule Management with dropdown */}

          <div>
            <button
              onClick={() => setCatOpen(!catOpen)}
              className="flex w-full items-center p-2 space-x-3 rounded hover:bg-gray-100"
            >
              <span className="w-6 h-6 text-gray-600">📂</span>
              {open && (
                <>
                  <span className="flex-1 text-left">Schedule Management</span>
                  <BsChevronDown
                    className={`w-4 h-4 transform transition-transform ${
                      catOpen ? 'rotate-180' : ''
                    }`}
                  />
                </>
              )}
            </button>

            {/* Dropdown items */}
            {open && catOpen && (
              <div className="ml-8 flex flex-col space-y-1">
                <Link to="addproduct" className="p-2 rounded hover:bg-gray-100">-/-</Link>
              </div>
            )}
          </div>

   {/* Analytics and Repotings with dropdown */}
          <div>
            <button
              onClick={() => setCatOpen(!catOpen)}
              className="flex w-full items-center p-2 space-x-3 rounded hover:bg-gray-100"
            >
              <span className="w-6 h-6 text-gray-600">📂</span>
              {open && (
                <>
                  <span className="flex-1 text-left">Analytics and Repotings</span>
                  <BsChevronDown
                    className={`w-4 h-4 transform transition-transform ${
                      catOpen ? 'rotate-180' : ''
                    }`}
                  />
                </>
              )}
            </button>

            {/* Dropdown items */}
            {open && catOpen && (
              <div className="ml-8 flex flex-col space-y-1">
                <Link to="addproduct" className="p-2 rounded hover:bg-gray-100">-/-</Link>
              </div>
            )}
          </div>

        </nav>
      </aside>

      {/* Main content */}
      <main
        className="flex-1 transition-margin duration-300"
        style={{
          marginLeft: open ? (window.innerWidth < 640 ? 0 : 256) : 64
        }}
      >
        <div className="p-6">
          <h1 className="text-2xl font-semibold">Main Content Area</h1>
        </div>
      </main>
    </div>
  )
}

export default Sidebar
