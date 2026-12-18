import React, { useContext } from 'react'
import { ThemeDataContext } from '../context/ThemeContext'

const Section2 = () => {

  const data = useContext(ThemeDataContext)

  return (
    <div className='sec2'>
      <h2>Section2 Component</h2>
      <p>{data}</p>
    </div>
  )
}

export default Section2