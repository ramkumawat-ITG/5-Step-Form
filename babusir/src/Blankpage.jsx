import React from 'react'
import { useNavigate } from 'react-router-dom'
const Blankpage = () => {
    const  navigate = useNavigate()
    const movetologin =()=>{
     navigate('/login');
    }
  return (
    <>
  <div className="outerdiv">
  <h1>Welcome</h1>
    <h1>
        Please Login Now
    </h1>
    <button className='mypyaribtn' onClick={movetologin}>Click To Login Now</button>
  </div>
    </>
  )
}

export default Blankpage