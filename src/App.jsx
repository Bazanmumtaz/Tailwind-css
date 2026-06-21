import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
    const products = [
    { id: 1, name: "Laptop", price: "$500" },
    { id: 2, name: "Mobile", price: "$300" },
    { id: 3, name: "Headphones", price: "$50" },
    { id: 4, name: "Camera", price: "$250" },
    { id: 5, name: "Watch", price: "$80" },
    { id: 6, name: "Speaker", price: "$40" },
  ];
  return (
    <>
      <div className="p-8 bg-black-500 min-h-screen">
      <h1 className="text-3xl font-bold text-center mb-6">
        Featured Products
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 ">
        {products.map((item) => (
          <div
            key={item.id}
            className="bg-gray-400 p-5 rounded-xl shadow-lg hover:scale-105 transition"
          >
            <img
              src="https://via.placeholder.com/250"
              alt=""
              className="w-full rounded-lg"
            />

            <h2 className="text-xl font-bold mt-3">{item.name}</h2>

            <p className="text-gray-500">Electronics</p>

            <p className="font-bold text-green-600 mt-2">
              {item.price}
            </p>

            <button className="w-full bg-green-500 text-white py-2 mt-3 rounded">
              Buy Now
            </button>
          </div>
        ))}
      </div>
    </div>
    </>
  )
}

export default App
