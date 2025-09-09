import React from 'react'
import { Link, useParams } from 'react-router-dom'
import { getMenuItemById } from '../data.js'
import ARViewer from './ARViewer.jsx'

export default function ARPage() {
  const { dishId } = useParams()
  const result = getMenuItemById(dishId)

  if (!result) {
    return (
      <div>
        <h1 className="text-xl font-semibold">Item not found</h1>
        <Link to="/" className="text-blue-600 hover:underline">Go home</Link>
      </div>
    )
  }

  const { restaurant, item } = result

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-2xl font-bold">{item.name}</h1>
          <p className="text-gray-500">{restaurant.name}</p>
        </div>
        <Link to={`/restaurant/${restaurant.id}`} className="text-blue-600 hover:underline">← Back to menu</Link>
      </div>

      <div className="bg-white border rounded-lg shadow p-4">
        <ARViewer modelUrl={item.modelUrl} modelUrlIos={item.modelUrlIos} alt={item.name} />
        <div className="mt-4">
          <p className="text-gray-700">{item.description}</p>
          <p className="text-green-700 font-semibold mt-1">${item.price.toFixed(2)}</p>
        </div>
      </div>
    </div>
  )
}


