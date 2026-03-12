import React from 'react'
import ProductCard from './components/ProductCard'

const App = () => {
const products=[
  {
    id:1,
    name:"Wireless Headphones",
    price:"₹1999",
    category:"Electronics",
    image:"https://i.pinimg.com/736x/56/ba/83/56ba83a4120c89af29b2d556da67b122.jpg"
  },
  {
    id:2,
    name:"Smart Watch",
    price:"₹2999",
    category:"Gadgets",
    image:"https://i.pinimg.com/736x/cd/11/21/cd1121d040acdaf74bc93176b68fab97.jpg"
  },
  {
    id:3,
    name:"Runnning Shoes",
    price:"₹2499",
    category:"Fashion",
    image:"https://i.pinimg.com/736x/9f/6b/e5/9f6be566592cf8559efad5c00c3d0ae4.jpg"
  }
]


  return (
    <div className='container'>
      <h1>Our Products</h1>
      <div className='products'>
          <ProductCard products={products}/>
      </div>
    </div>
  )
}

export default App
