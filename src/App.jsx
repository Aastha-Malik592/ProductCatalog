import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Routes, Route } from 'react-router-dom'

import Navbar from './Components/Navbar'
import Home from './Pages/Home'
import ProductDetails from './Pages/ProductDetails'

const App = () => {

  const [products, setProducts] = useState([])
  const [search, setSearch] = useState('')
  const [currentPage, setCurrentPage] = useState(1)

  // Fetch Products

  const getProducts = async () => {

    const response = await axios.get(
      'https://dummyjson.com/products'
    )

    setProducts(response.data.products)
  }

  useEffect(() => {
    getProducts()
  }, [])

  // Search Filter

  const filteredProducts = products.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase())
  )

  // Pagination

  const productsPerPage = 8

  const lastIndex = currentPage * productsPerPage

  const firstIndex = lastIndex - productsPerPage

  const currentProducts = filteredProducts.slice(
    firstIndex,
    lastIndex
  )

  // Total Pages

  const totalPages = Math.ceil(
    filteredProducts.length / productsPerPage
  )

  // Page Numbers

  const pageNumbers = []

  for (let i = 1; i <= totalPages; i++) {
    pageNumbers.push(i)
  }

  return (

    <div>

      {/* Global Navbar */}

      <Navbar />

      <Routes>

        <Route
          path='/'
          element={
            <Home
              search={search}
              setSearch={setSearch}
              currentProducts={currentProducts}
              setCurrentPage={setCurrentPage}
              pageNumbers={pageNumbers}
            />
          }
        />

        <Route
          path='/product/:id'
          element={<ProductDetails />}
        />

      </Routes>

    </div>

  )
}

export default App