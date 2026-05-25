import React from 'react'
import { Link } from 'react-router-dom'

const Home = ({
  search,
  setSearch,
  setCurrentPage,
  currentProducts,
  pageNumbers
}) => {

  return (

    <div>

      {/* Search Box */}

      <div className='search-box'>

        <input
          type='text'
          placeholder='Search products'
          value={search}
          onChange={(e) => {
            setSearch(e.target.value)
            setCurrentPage(1)
          }}
        />

      </div>

      {/* Products */}

      <div className='product-container'>

        {
          currentProducts.map((item) => (

            <Link
              to={`/product/${item.id}`}
              key={item.id}
              className='link'
            >

              <div className='card'>

                <img src={item.thumbnail} alt='' />

                <h3>{item.title}</h3>

                <p>${item.price}</p>

              </div>

            </Link>

          ))
        }

      </div>

      {/* Pagination */}

      <div className='pagination'>

        {
          pageNumbers.map((number) => (

            <button
              key={number}
              onClick={() => setCurrentPage(number)}
            >
              {number}
            </button>

          ))
        }

      </div>

    </div>

  )
}

export default Home