import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Home from './components/Home.jsx'
import RestaurantMenu from './components/RestaurantMenu.jsx'
import ARPage from './components/ARPage.jsx'

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-white border-b">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link to="/" className="text-xl font-semibold">AR Menu</Link>
        </div>
      </header>
      <main className="flex-1">
        <div className="max-w-5xl mx-auto px-4 py-6">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/restaurant/:restaurantId" element={<RestaurantMenu />} />
            <Route path="/ar/:dishId" element={<ARPage />} />
          </Routes>
        </div>
      </main>
      <footer className="border-t bg-white">
        <div className="max-w-5xl mx-auto px-4 py-4 text-sm text-gray-500">© {new Date().getFullYear()} AR Menu</div>
      </footer>
    </div>
  )
}


