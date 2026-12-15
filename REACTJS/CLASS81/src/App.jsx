import React from 'react'
import axios from 'axios'
import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import AllSections from './components/AllSections'
import Footer from './components/Footer'

const App = () => {

  const [newTheme, setNewTheme] = useState('')

  const [theme, setTheme] = useState('light')

  const handleSubmit = (e) => {
    e.preventDefault()
  }
  return (
    <div>
      <Navbar theme ={theme} />
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder='Enter the theme' />
        <button>Submit</button>
      </form>
        
    </div>
  )
}

export default App

