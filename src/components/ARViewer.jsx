import React from 'react'

export default function ARViewer({ modelUrl, modelUrlIos, alt }) {
  return (
    <model-viewer
      src={modelUrl}
      ios-src={modelUrlIos}
      alt={alt}
      ar
      ar-modes="webxr scene-viewer quick-look"
      ar-placement="floor"
      camera-controls
      auto-rotate
      style={{ width: '100%', height: '500px' }}
    >
      <button slot="ar-button" className="px-4 py-2 rounded bg-black text-white hover:bg-gray-800">
        View in your space
      </button>
    </model-viewer>
  )
}


