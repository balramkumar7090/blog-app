import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from "axios";
 import {toast } from 'react-toastify';

const Signup = () => {
    const[form,setForm]=useState({
      namee:"",
      email:"",
      password:"",
      image:null
    })

    const navigate=useNavigate();
    const [loading,setLoading]=useState(false)

    const change=(e)=>{
      console.log(e.target.value)
      setForm({...form,[e.target.name]:e.target.value})
    }

    const filehandler=(e)=>{

      setForm({...form,image:e.target.files[0]})
    }

    const handlesubmit=async(e)=>{
      e.preventDefault();

      try {
        const data=new  FormData();
        data.append("name",form.namee);
        data.append("email",form.email);
        data.append("password",form.password);
        data.append("image",form.image);
        setLoading(true);

        const res=await axios.post("https://blog-app-5-d8om.onrender.com/user/register",data,{
          headers:{
            "Content-Type":"multipart/form-data",
          }
        });
        console.log(res)

        if(res.data.success) {
          toast.success(res.data.message || "signup successfully");

          navigate("/login")
        }

        
      } catch (error) {
         toast.error(error.message)
      } finally {
        setLoading(false);
      }

    }

  return (
    <div className='w-full bg-pink-200 py-12 mx-auto flex items-center justify-center'>
      <div className='w-full bg-white max-w-md p-5 mx-auto py-6 border-1 border-gray-200 shadow-md'>
        <h1 className='text-lg font-bold text-center text-gray-700'>Create your account!</h1>
        <form className='flex flex-col gap-5 mt-5 w-full' onSubmit={handlesubmit}>
          <input type='text' placeholder='Your name' required className='w-full p-2 border border-gray-300 rounded outline-none' name='namee' value={form.namee} onChange={change}/>
          <input type='email' placeholder='Your email' required className='w-full p-2 border border-gray-300 rounded outline-none' name='email' value={form.email} onChange={change}/>
          <input type='password' placeholder='Your Password' required className='w-full p-2 border border-gray-300 rounded outline-none' name='password' value={form.password} onChange={change}/>
          <input type='file' required className='w-full p-2 border border-gray-300 rounded outline-none' accept="image/*" onChange={filehandler}/>
          <button className='bg-orange-600 text-white px-6 py-2 w-full cursor-pointer'>Signup</button>
        </form>
        <p className='text-center mt-4'>Already have an account?<Link to="/login" className='text-orange-600 cursor-pointer'>Login Here</Link></p>
      </div>
    </div>
  )
}

export default Signup