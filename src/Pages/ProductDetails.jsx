import React, { useEffect, useState } from 'react'
import axios from 'axios'

import {
  useParams,
  useNavigate
} from 'react-router-dom'

const ProductDetails = () => {

  const { id } = useParams()

  const navigate = useNavigate()

  const [product, setProduct] = useState({})

  const getSingleProduct = async () => {

    const response = await axios.get(
      `https://dummyjson.com/products/${id}`
    )

    setProduct(response.data)
  }

  useEffect(() => {
    getSingleProduct()
  }, [])

  return (

    <div className='details-wrapper'>

      {/* Back Button */}

      <button
        className='back-btn'
        onClick={() => navigate(-1)}
      >
        ← Back
      </button>

      <div className='details-container'>

        <img src={product.thumbnail} alt='' />

        <div className='details-content'>

          <h1>{product.title}</h1>

          <p>{product.description}</p>

          <h2>${product.price}</h2>

          <h3>Brand: {product.brand}</h3>

          <h3>Category: {product.category}</h3>

          <h3>Rating: {product.rating}</h3>

        </div>

      </div>

    </div>

  )
}

export default ProductDetails