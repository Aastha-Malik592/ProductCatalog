import React from 'react'
import './Navbar.css'

const Navbar = () => {

  return (

    <div className='NavbarDetail'>

      <div className='Nav-logo'>

        <img
          src='https://logowik.com/content/uploads/images/catalog8143.logowik.com.webp'
          alt=''
        />

      </div>

      <div className='Nav-Details'>

        <h2>Product Catalog</h2>

        <select>

          <option>All</option>
          <option>Electronics</option>
          <option>Clothing</option>
          <option>Health-Care</option>
          <option>Utensils</option>

        </select>

        <a href='#Home'>Home</a>
        <a href='#About'>About</a>
        <a href='#Contact'>Contact</a>

      </div>

    </div>

  )
}

export default Navbar