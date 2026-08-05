import React from 'react';
import { Link } from 'react-router-dom';

const Login = () => {
  return (
    
    <div className='h-screen w-full flex items-center justify-center'>
        <Link to="/Loginpage" className='bg-blue px-8 py-2 text-white'>Login</Link>
    </div>
  )
}

export default Login 