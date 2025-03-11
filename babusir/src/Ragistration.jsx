import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export let profileData = {};

const Ragistration = () => {
  const [image, setImage] = useState(null);
  const [imageError, setImageError] = useState("");
  const [name, setName] = useState("");
  const [Lname, LsetName] = useState("");
  const [Number, setNumber] = useState("");
  const [Address, setAddress] = useState("");
  const [Email , setEmail] = useState("");
  const [Password , setPassword] = useState("");
  const [Gender , setGender] = useState("");
  const [Hobby, setHobby] = useState([]);
  const [Kakcha , setKakcha] = useState("");
  const [editeUser, setEditeUser] = useState(false); 
  const [disableData, setDisableData] = useState(false)
 
  useEffect(() => {
    const savedImage = localStorage.getItem("profileImage");
    const savedData = JSON.parse(localStorage.getItem("loginUser"));
    const editUserValue = localStorage.getItem("edituser") === "true";
   
    if (savedData) {
      setName(savedData.name);
      LsetName(savedData.lastName);
      setNumber(savedData.Number);
      setAddress(savedData.Address);
      setImage(savedImage);
      setKakcha(savedData.Kakcha);
      setHobby(savedData.Hobby);
      setGender(savedData.Gender);
      setPassword(savedData.Password);
      setEmail(savedData.Email);
      setDisableData(true)
    }

    setEditeUser(editUserValue);
  }, []);
  const addressRegex = /^(?=.*[a-zA-Z])[a-zA-Z0-9,\/ ]+$/;
  
  const [errors, setErrors] = useState({});

  const navigate = useNavigate();

  const validateForm = () => {
    let formErrors = {};
    if (!name.trim() || !/^[ a-zA-Z0-9,#.-]+$/.test(name)){
      formErrors.name = "First name is require";
    } 
    else if(name.length <= 4){
      formErrors.name = "Minimum 5 char are required";
    }
    if (!Lname.trim()) formErrors.Lname = "Last Name is required";
    if (!Number || Number.length !== 10) formErrors.Number = "Phone Number must be 10 digits";
    if (!Address.trim()) formErrors.Address = "Address is required";
    else if(!addressRegex.test(Address)){
      formErrors.Address = "Alfabet is Must Be required";
    }
    
    if (!Email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(Email))
      formErrors.Email = "Valid Email is required";
    if (!Password || Password.length <= 5) formErrors.Password = "Pasword more than 5 digit";
    if (!Gender) formErrors.Gender = "Gender is required";
    if (Hobby.length === 0) formErrors.Hobby = "At least one hobby is required";
    if (!Kakcha) formErrors.Kakcha = "Class is required";
    if (!image) formErrors.image = "Profile image is required";
  
    setErrors(formErrors);
    return Object.keys(formErrors).length === 0;
  };
  
   
 
  const updateData = (e) =>{
    e.preventDefault();
    setDisableData(true)
    if (validateForm()) {
      const obj = {
        name:name,
        lastName: Lname,
        Number : Number,
        Address : Address,
        File: image,
        Password : Password,
        Email : Email,
        Gender : Gender,
        Hobby : Hobby,
        Kakcha : Kakcha,
      };

     
      const savedData = JSON.parse(localStorage.getItem("profileData")) || [];
      const index = savedData.findIndex((user) => user.Email === obj.Email);
  
      if (index !== -1) {
        savedData[index] = obj; 
        localStorage.setItem("loginUser", JSON.stringify(obj));
        localStorage.setItem("profileData", JSON.stringify(savedData));
        localStorage.setItem("edituser" , false)
        navigate("/show");

      }

  }
  }
  const showmydata = (e) => {
    e.preventDefault();
    if (validateForm()) {
      const obj = {
        name:name,
        lastName: Lname,
        Number : Number,
        Address : Address,
        File: image,
        Password : Password,
        Email : Email,
        Gender : Gender,
        Hobby : Hobby,
        Kakcha : Kakcha,
      };

     
      const savedData = JSON.parse(localStorage.getItem("profileData")) || [];
      if(savedData.Email === obj.Email && savedData.Password === obj.Password){
        profileData = obj;
        localStorage.setItem("profileData", JSON.stringify(profileData));
        navigate("/show"); 
       }

       else if (Array.isArray(savedData)) {
                setErrors((prevErrors) => ({
              ...prevErrors,
              email: "Email is already registered. Please use a different email.",
            }));
           
        profileData = obj;
        console.log("data hassss on this side")
        const updatedUsers = [...savedData, profileData];
        localStorage.setItem("profileData", JSON.stringify(updatedUsers));
        navigate("/login");
        return;
      }

      else if(savedData.Email !== obj.Email || savedData.Password !== obj.Password  || savedData.name !== obj.name || savedData.Kakcha !== obj.Kakcha || savedData.Address !== obj.Address){
        navigate("/show"); // editt
        profileData = obj;
        localStorage.setItem("profileData", JSON.stringify(profileData));
      }
    
    
      else {
        if (obj.Email !== "" && obj.Password !== "") {
          navigate("/login");
          profileData = obj;
         localStorage.setItem("profileData", JSON.stringify(profileData)) ||[];
       
        }
        
        
        else {
          setErrors((prev) => ({ ...prev, general: "Please enter your data" }));
        }
      }
    }
  };

  const BorderChange = (e) => {
    let border = document.querySelectorAll(".border");
    border.forEach((changeC) => {
      changeC.style.border = "1px solid #ccc";
    });
    e.target.style.border = "2px solid #3f51b5";
  };

  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
  
    // Check file size
    if (file.size > 50 * 1024) {
      setImageError("File size must be less than 50KB");
      setImage(null);
      return;
    }

    const img = new Image();
    img.src = URL.createObjectURL(file);
  
    img.onload = async () => {
      if (img.width > 50 || img.height > 50) {
        setImageError("Image dimensions must be 50x50 pixels or smaller");
        setImage(null);
      } else {
        setImageError("");
      
        const reader = new FileReader();
        reader.onload = () => {
          const base64Image = reader.result;
          setImage(base64Image); 
          localStorage.setItem("profileImage", base64Image); 
        };
        reader.readAsDataURL(file);
      }
    };
  
    img.onerror = () => {
      setImageError("Invalid image file");
      setImage(null);
    };
  };
  const handleHobbyChange = (e) => {
    const value = e.target.value;
    console.log("Current Hobby:", Hobby); 
    setHobby((prev) => {
      console.log("Previous Hobby:", prev); 
      if (!Array.isArray(prev)) return [value]; 
  
      return e.target.checked
        ? [...prev, value]
        : prev.filter((hobby) => hobby !== value);
    });
  };
  
  return (
    <>
      <div className="heading">
            <h2>Ragistration Form</h2>
        </div>
        <nav>
        <ul>
        

          
        </ul>
       </nav>
      <p className="pCenter">Enter Your Details</p>
      <form>
        <div className="nameDiv">
        <input
    type="email"
    value={Email}
    disabled={disableData}
    placeholder="Email*"
    onChange={(e) => {
        const value = e.target.value;
        setEmail(value);
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            setErrors((prevErrors) => ({
                ...prevErrors,
                Email: 'Invalid email format',
            }));
        } else {
            setErrors((prevErrors) => ({
                ...prevErrors,
                Email: '',
            }));
        }
    }}
    onClick={BorderChange}
    className={`border ${errors.Email ? 'error-border' : ''}`}
    required
/>
{errors.Email && <p className="error email">{errors.Email}</p>}

<input
  type="password"
  value={Password}
  disabled={disableData}
  placeholder="Password*"
  onChange={(e) => {
    const value = e.target.value;
    setPassword(value);

    
    if (!/^(?=(.*[A-Z]){2})/.test(value)) {
      setErrors((prevErrors) => ({
        ...prevErrors,
        Password: 'Password least two uppercase letters.',
      }));
    } else {
      setErrors((prevErrors) => ({
        ...prevErrors,
        Password: '',
      }));
    }
  }}
  onClick={BorderChange}
  className={`border ${errors.Password ? 'error-border' : ''}`}
  required
/>
{errors.Password && <p className="error password personal">{errors.Password}</p>}
        </div>

        <div className="nameDiv">

    <input
    type="text"
    value={name}
    placeholder="Name*"
    onChange={(e) => {
        const value = e.target.value;
        setName(value);
        
        if (!/^[a-zA-Z\s]+$/.test(value)) {
          setErrors((prevErrors) => ({
              ...prevErrors,
              name: 'Invalid Name format',
          }));
      } else {
          setErrors((prevErrors) => ({
              ...prevErrors,
              name: '',
          }));
      }
    }}
    onClick={BorderChange}
    className={`border ${errors.name ? 'error-border' : ''}`}
    required
/>
{errors.name && <p className="error email">{errors.name}</p>}
<input
    type="text"
    value={Lname}
    placeholder="Last Name*"
    onChange={(e) => {
        const value = e.target.value;
        LsetName(value);
        
        if (!/^[a-zA-Z\s]+$/.test(value)) {
          setErrors((prevErrors) => ({
              ...prevErrors,
              Lname: 'Invalid Last name format',
          }));
      } else {
          setErrors((prevErrors) => ({
              ...prevErrors,
              Lname: '',
          }));
      }
    }}
    onClick={BorderChange}
    className={`border ${errors.Lname ? 'error-border' : ''}`}
    required
/>
          {errors.Lname && <p className="error password">{errors.Lname}</p>}
        </div>

        <div className="nameDiv">
        <input
    type="text"
    value={Number}
    placeholder="Phone Number*"
    onChange={(e) => {
        const value = e.target.value;
        setNumber(value);
        
        if (!/^[0-9]+$/.test(value)) {
          setErrors((prevErrors) => ({
              ...prevErrors,
              Number: 'Enter valid Number',
          }));
      } else {
          setErrors((prevErrors) => ({
              ...prevErrors,
              Number: '',
          }));
      }
    }}
    onClick={BorderChange}
    className={`border ${errors.Number ? 'error-border' : ''}`}
    required
/>
          {errors.Number && <p className="error email">{errors.Number}</p>}
          <textarea
  value={Address}
  placeholder="Address*"
  onChange={(e) => setAddress(e.target.value)}
  onClick={BorderChange}
  className="border"
  rows="1.4"
  cols="100"
/>


{errors.Address && <p className="error password">{errors.Address}</p>}

        </div>
        <h3 className="gender">Select Gender*</h3>
        <div className="nameDiv margin0">
    
        <div className="divflexcolo">
        <label>
        Male
              <input
                type="radio"
                value="Male"
                checked={Gender === "Male"}
                onChange={(e) => setGender(e.target.value)}
                className="border radio"
              />
              
            </label>
            <label>
            Female
              <input
                type="radio"
                value="Female"
                checked={Gender === "Female"}
                onChange={(e) => setGender(e.target.value)}
                className="border radio"
              />
              
            </label>
            <label>
            Other
              <input
                type="radio"
                value="Other"
                checked={Gender === "Other"}
                onChange={(e) => setGender(e.target.value)}
                className="border radio"
              />
             
            </label>
        </div>
            {errors.Gender && <p className="error email gender">{errors.Gender}</p>}



          
            <div className="hobies">
  <h3>Select Your Hobbies</h3>
  <label>
  Playing Cricket
  <input
    type="checkbox"
    value="Playing Cricket"
    checked={Array.isArray(Hobby) && Hobby.includes("Playing Cricket")} 
    onChange={handleHobbyChange}
  />
</label>
<label>
  Listening to Music
  <input
    type="checkbox"
    value="Listening to Music"
    checked={Array.isArray(Hobby) && Hobby.includes("Listening to Music")}
    onChange={handleHobbyChange}
  />
</label>
<label>
  Reading Books
  <input
    type="checkbox"
    value="Reading Books"
    checked={Array.isArray(Hobby) && Hobby.includes("Reading Books")}
    onChange={handleHobbyChange}
  />
</label>
<label>
  Traveling
  <input
    type="checkbox"
    value="Traveling"
    checked={Array.isArray(Hobby) && Hobby.includes("Traveling")}
    onChange={handleHobbyChange}
  />
</label>

</div>
{errors.Hobby && <p className="error hobby">{errors.Hobby}</p>}

        </div>

        <div className="nameDiv flexdiv">
          <label className="heloosss">
            <p>Profile Image</p>
            <input
              type="file"
              onChange={handleImageChange}
              onClick={BorderChange}
              className="border"
              accept="image/*"
            />
          </label>
          {imageError && <p className="design" style={{ color: "red" }}>{imageError}</p>}
          {errors.image && <p className="error image">{errors.image}</p>}
          {image && (
            <img
              src={image}
              alt="Uploaded preview"
              style={{ marginTop: "20px", maxWidth: "100px", maxHeight: "100px" }}
            />
          )}
          <select
            value={Kakcha}
            onChange={(e) => setKakcha(e.target.value)}
            onClick={BorderChange}
            className="border setinput"
          >
            <option value="">Select Class*</option>
            <option value="10th">Class 10th</option>
            <option value="12th">Class 12th</option>
          </select>
          {errors.Kakcha && <p className="error kakcha">{errors.Kakcha}</p>}
        </div>

        <div className="butts">
  {(!editeUser) ? (
    <button className="showdata" id="mybtn" onClick={showmydata}>
      Save
    </button>
  ) : (
    <button className="showdata" id="mybtn" onClick={updateData}>
      Update
    </button>
  )}
</div>

        {errors.general && <p className="error">{errors.general}</p>}
      </form>
    </>
  );
};

export default Ragistration;
