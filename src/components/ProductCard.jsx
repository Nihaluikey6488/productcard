import React from 'react'
import './ProductCard.css'
const ProductCard = ({products}) => {
  console.log(products)
  return (
    <div className='cards'>
<div className="card">
  <div className="image-div">
      <img src={products[0].image} alt="" />
  </div>
    <div className="content">
        <h3>{products[0].name}</h3>
        <h5>{products[0].category}</h5>
        <h4>{products[0].price}</h4>
        <button>Add To Cart</button>
    </div>
</div>
<div className="card">
  <div className="image-div">
      <img src={products[1].image} alt="" />
  </div>
    <div className="content">
        <h3>{products[1].name}</h3>
        <h5>{products[1].category}</h5>
        <h4>{products[1].price}</h4>
        <button>Add To Cart</button>
    </div>
</div>
<div className="card">
  <div className="image-div">
      <img src={products[2].image} alt="" />
  </div>
    <div className="content">
        <h3>{products[2].name}</h3>
        <h5>{products[2].category}</h5>
        <h4>{products[2].price}</h4>
        <button>Add To Cart</button>
    </div>
</div>

    </div>
  )
}

export default ProductCard
