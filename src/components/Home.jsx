import React from 'react'
import { Link } from 'react-router-dom'
import { restaurants } from '../data.js'

export default function Home() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Restaurants</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {restaurants.map(restaurant => (
          <Link
            key={restaurant.id}
            to={`/restaurant/${restaurant.id}`}
            className="block bg-white rounded-lg shadow hover:shadow-md transition overflow-hidden border"
          >
            <div className="p-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold">{restaurant.name}</h2>
                <span className="text-sm text-gray-500">{restaurant.location}</span>
              </div>
              <p className="text-sm text-gray-500 mt-1">{restaurant.menu.length} items</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}


