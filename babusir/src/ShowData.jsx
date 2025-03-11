import React from 'react'
import { NavLink } from 'react-router-dom'
import { profileData } from './Ragistration'
import { useNavigate } from 'react-router-dom'
console.log(profileData)


const ShowData = () => {

 
    const storedData = JSON.parse(localStorage.getItem("loginUser"));

    const savedImage = localStorage.getItem("profileImage");
  
    const  navigate = useNavigate()
    const getMoveToFirst =()=>{
      localStorage.setItem("edituser" , true)
      navigate('/register')
    }
    const ResetB = () => {
      localStorage.setItem("login" , "false")
      localStorage.removeItem("loginUser");
      localStorage.setItem("edituser" , false)

        navigate('/login');
    }
  return (
    <>
<div className="overallcontainer">
<h2 className='center'>Dashboard</h2>
<div className="buttonslast">
<div className="inerbtn">
<button type='reset' className='reset' onClick={ResetB}>Log Out</button>
<button onClick={getMoveToFirst} className='reset'>Edit</button>
</div>
</div>
<div className="innerwritingdiv">
  
<div className="profiledata flexprofile">
   <div className="image">
<p><img id='myimgae' src={savedImage} alt="Image" /></p>

</div>
 <div className="writingprofile">
 <div className="flexName"> <h2>{storedData.name}</h2>
  <h2>{storedData.lastName}</h2></div>
<div className="pleft">
<p className='paddingp'><strong>Email</strong> : {storedData.Email}</p>
<p className='paddingp'><strong>Address</strong> : {storedData.Address}</p>

<p><strong>Number</strong> : {storedData.Number}</p>
</div>

<div className="pleft">
<p className='paddingp'><strong>Gender</strong>: {storedData.Gender}</p>
<p><strong>Hobby</strong> : <span>{storedData.Hobby}</span></p>
<p><strong>Class</strong> : {storedData.Kakcha}</p>
</div> 
 
 </div>


   </div>

</div>
</div>

    </>
  )
}

export default ShowData