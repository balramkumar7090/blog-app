import React from 'react'
import { assets } from '../assets/assets'

const Contact = () => {
  return (
    <div>
      <h1 className='text-center text-3xl uppercase font-bold my-8'>Contact</h1>
            <p className='text-gray-700 text-lg leading-relaxed max-w-2xl mx-auto my-6'>
              Welcome to <span className='text-blue-600 font-semibold'>MyBlog</span>,
              where we share ideas, stories, and insights on topics that matter. Our goal is to create simple, helpful, and engaging content that informs and inspires readers. Whether you’re here to learn something new, explore different perspectives, or stay updated with the latest trends, we aim to make your reading experience valuable and enjoyable. We believe knowledge grows when it’s shared, and this blog is our small step in that direction
            </p>
            <div>
              <img src={assets.contact}  alt='' />
            </div>
    </div>
  )
}

export default Contact