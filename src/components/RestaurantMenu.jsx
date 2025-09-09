import React from 'react'
import { Link, useParams } from 'react-router-dom'
import { getRestaurantById } from '../data.js'

export default function RestaurantMenu() {
  const { restaurantId } = useParams()
  const restaurant = getRestaurantById(restaurantId)

  if (!restaurant) {
    return (
      <div>
        <h1 className="text-xl font-semibold">Restaurant not found</h1>
        <Link to="/" className="text-blue-600 hover:underline">Go back</Link>
      </div>
    )
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-2xl font-bold">{restaurant.name}</h1>
          <p className="text-gray-500">{restaurant.location}</p>
        </div>
        <Link to="/" className="text-blue-600 hover:underline">← All restaurants</Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {restaurant.menu.map(item => (
          <div key={item.id} className="bg-white rounded-lg border shadow-sm overflow-hidden">
            <div className="flex">
              <img
                src={item.thumbnailUrl}
                alt={item.name}
                className="w-32 h-32 object-cover"
                loading="lazy"
              />
              <div className="p-4 flex-1">
                <div className="flex items-start justify-between">
                  <h3 className="text-lg font-semibold">{item.name}</h3>
                  <span className="text-green-700 font-medium">${item.price.toFixed(2)}</span>
                </div>
                <p className="text-sm text-gray-600 mt-1">{item.description}</p>
                <div className="mt-3">
                  <Link
                    to={`/ar/${item.id}`}
                    className="inline-flex items-center px-3 py-2 rounded bg-black text-white hover:bg-gray-800"
                  >
                    View in AR
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}


