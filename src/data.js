export const restaurants = [
  {
    id: 'bella-bistro',
    name: 'Bella Bistro',
    location: 'Downtown',
    menu: [
      {
        id: 'margherita-pizza',
        name: 'Margherita Pizza',
        price: 12.99,
        description: 'Classic pizza with tomatoes, mozzarella, and basil.',
        thumbnailUrl: 'https://images.unsplash.com/photo-1548365328-9f547fb095d6?w=800&q=80&auto=format&fit=crop',
        modelUrl: 'https://modelviewer.dev/shared-assets/models/Astronaut.glb',
        modelUrlIos: 'https://modelviewer.dev/shared-assets/models/Astronaut.usdz',
      },
      {
        id: 'tiramisu',
        name: 'Tiramisu',
        price: 6.5,
        description: 'Espresso-soaked ladyfingers with mascarpone cream.',
        thumbnailUrl: 'https://images.unsplash.com/photo-1604644401890-0bd678c27ec9?w=800&q=80&auto=format&fit=crop',
        modelUrl: 'https://modelviewer.dev/shared-assets/models/Astronaut.glb',
        modelUrlIos: 'https://modelviewer.dev/shared-assets/models/Astronaut.usdz',
      },
    ],
  },
  {
    id: 'sakura-sushi',
    name: 'Sakura Sushi',
    location: 'Riverside',
    menu: [
      {
        id: 'dragon-roll',
        name: 'Dragon Roll',
        price: 14.25,
        description: 'Shrimp tempura roll topped with avocado and eel sauce.',
        thumbnailUrl: 'https://images.unsplash.com/photo-1569718212165-3a8278d2d9ce?w=800&q=80&auto=format&fit=crop',
        modelUrl: 'https://modelviewer.dev/shared-assets/models/Astronaut.glb',
        modelUrlIos: 'https://modelviewer.dev/shared-assets/models/Astronaut.usdz',
      },
      {
        id: 'miso-soup',
        name: 'Miso Soup',
        price: 3.75,
        description: 'Traditional miso soup with tofu and seaweed.',
        thumbnailUrl: 'https://images.unsplash.com/photo-1625944528517-d8ae9bdf3b5a?w=800&q=80&auto=format&fit=crop',
        modelUrl: 'https://modelviewer.dev/shared-assets/models/Astronaut.glb',
        modelUrlIos: 'https://modelviewer.dev/shared-assets/models/Astronaut.usdz',
      },
    ],
  },
]

export function getRestaurantById(restaurantId) {
  return restaurants.find(r => r.id === restaurantId)
}

export function getMenuItem(restaurantId, itemId) {
  const restaurant = getRestaurantById(restaurantId)
  if (!restaurant) return undefined
  return restaurant.menu.find(m => m.id === itemId)
}

export function getMenuItemById(itemId) {
  for (const r of restaurants) {
    const match = r.menu.find(m => m.id === itemId)
    if (match) {
      return { restaurant: r, item: match }
    }
  }
  return undefined
}


