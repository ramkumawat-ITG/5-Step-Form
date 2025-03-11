import React from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
const Protected = ({ Component}) => {
    let login  = localStorage.getItem('login');
    if(login){
        return <Navigate to='/show'/>
    }
    return  Component;
}

export default Protected