import axios from 'axios';
import React, { useState } from 'react'
import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom'
import {toast } from 'react-toastify';
import { StoreContext } from '../context/StoreContext';

const Login = () => {
  const [form,setForm]=useState({
    email:"",
    password:""
  })
  const navigate=useNavigate();
  const[loading,setLoading]=useState(false)

  const {loginUser}=useContext(StoreContext)
  const token=localStorage.getItem("token")

  const change=(e)=>{
    setForm({...form,[e.target.name]:e.target.value})
  }

  const handlesubmit=async(e)=>{
     e.preventDefault();
 try {
   setLoading(true)

  const res=await axios.post("https://blog-app-5-d8om.onrender.com/user/login",form,{
    headers:{
      "Content-Type":"application/json",
    }
  });
  if(res.data.success){
     const{user,token}=res.data;
     loginUser(user,token);
    toast.success(res.data.message);
    navigate("/")
  }
  
 } catch (err) {
    toast.error(err.message)
 }
 finally{
  setLoading(false);
 }
     
  }


  return (
     <div className='w-full bg-pink-200 py-12 mx-auto flex items-center justify-center'>
      <div className='w-full bg-white max-w-md p-5 mx-auto py-6 border-1 border-gray-200 shadow-md'>
        <h1 className='text-lg font-bold text-center text-gray-700'>Login your account!</h1>
        <form className='flex flex-col gap-5 mt-5 w-full' onSubmit={handlesubmit}>
         
          <input type='email' placeholder='Your email' required className='w-full p-2 border border-gray-300 rounded outline-none' name="email" value={form.email} onChange={change}/>
          <input type='password' placeholder='Your Password' required className='w-full p-2 border border-gray-300 rounded outline-none' name='password' value={form.password} onChange={change}/>
          <button className='bg-orange-600 text-white px-6 py-2 w-full cursor-pointer'>Signin</button>
        </form>
        <p className='text-center mt-4'>Don't have an account?<Link to="/signup" className='text-orange-600 cursor-pointer'>register Here</Link></p>
      </div>
    </div>
  )
}

export default Login