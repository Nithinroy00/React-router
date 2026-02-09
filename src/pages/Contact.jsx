import React from 'react'
import { useNavigate } from 'react-router-dom'

const Contact = () => {

  const navigate = useNavigate()
  
  return(
    <div>
        <h1>6302893949</h1>
        <div className='contact-buttons'>
          <button onClick={()=>navigate('info')}>ContactInfo</button>
          <button onClick={()=>navigate('form')}>ContactForm</button>
        </div>
    </div>
  )
}

export default Contact