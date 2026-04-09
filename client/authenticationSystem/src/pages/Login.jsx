
import { useContext, useState } from 'react'
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import { toast } from 'react-toastify';
import axios from 'axios'

const Login = () => {
    const navigate = useNavigate();

    const {backendUrl, setIsLoggedIn, fetchUserData} = useContext(AppContext)

    const [state, setState] = useState('Sign Up');
    const [name,setName] = useState('')
    const [email,setEmail] = useState('')
    const [password,setPassword] = useState('')

    const onSubmitHandler = async (e) => {
    e.preventDefault()

    try {
        axios.defaults.withCredentials = true

        if (state === 'Sign Up') {
            const { data } = await axios.post(
                backendUrl + '/api/auth/register',
                { name, email, password }
            )

            if (data.success) {
                setIsLoggedIn(true)
                fetchUserData();
                navigate('/')
            } else {
                toast.error(data.message)
            }
        } else {
            const { data } = await axios.post(
                backendUrl + '/api/auth/login',
                { email, password }
            )

            if (data.success) {
                setIsLoggedIn(true)
                fetchUserData();
                navigate('/')
            } else {
                toast.error(data.message)
            }
        }
    } catch (error) {
        toast.error(
            error.response?.data?.message || 'Something went wrong'
        )
    }
}


  return (
    <div className='flex items-center justify-center min-h-screen px-6 sm:px-0 bg-gradient-to-br from-blue-200 via-purple-300 to-purple-400'>

      <img
        src={assets.logo}
        alt="Logo"
        onClick={() => navigate("/")}
        className='absolute left-5 sm:left-20 top-5 w-28 sm:w-32 cursor-pointer'
      />

      <div className='w-full max-w-md bg-white/10 border border-white/35 rounded-2xl px-8 py-10'>

        {/* Header */}
        <div className='flex flex-col items-center mb-7'>
          <div className='w-12 h-12 rounded-xl bg-white/20 border border-white/40 flex items-center justify-center mb-4'>
            <svg className='w-6 h-6 text-white' fill='none' stroke='currentColor' strokeWidth={2} viewBox='0 0 24 24'>
              <path strokeLinecap='round' strokeLinejoin='round' d='M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2' />
              <circle cx='12' cy='7' r='4' />
            </svg>
          </div>
          <h2 className='text-2xl font-medium text-white'>
            {state === 'Sign Up' ? 'Create account' : 'Welcome back'}
          </h2>
          <p className='text-sm text-white/70 mt-1'>
            {state === 'Sign Up' ? 'Sign up to get started today' : 'Log in to your account'}
          </p>
        </div>

        {/* Form */}
        <form className='flex flex-col gap-3' onSubmit={onSubmitHandler}>

          {/* Full Name — Sign Up only */}
          {state === 'Sign Up' && (
            <div className='flex items-center gap-3 bg-white/15 border border-white/28 rounded-full px-4 h-[46px]'>
              <svg className='w-4 h-4 text-white/70 shrink-0' fill='none' stroke='currentColor' strokeWidth={2} viewBox='0 0 24 24'>
                <path strokeLinecap='round' strokeLinejoin='round' d='M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2' />
                <circle cx='12' cy='7' r='4' />
              </svg>
              <input
                className='bg-transparent outline-none text-white placeholder:text-white/55 text-sm w-full'
                type='text'
                onChange={e => setName(e.target.value)}
                value={name}
                placeholder='Full name'
                required
              />
            </div>
          )}

          {/* Email */}
          <div className='flex items-center gap-3 bg-white/15 border border-white/28 rounded-full px-4 h-[46px]'>
            <svg className='w-4 h-4 text-white/70 shrink-0' fill='none' stroke='currentColor' strokeWidth={2} viewBox='0 0 24 24'>
              <rect x='2' y='4' width='20' height='16' rx='2' />
              <path strokeLinecap='round' strokeLinejoin='round' d='m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7' />
            </svg>
            <input
              className='bg-transparent outline-none text-white placeholder:text-white/55 text-sm w-full'
              type='email'
                onChange={e => setEmail(e.target.value)}
                value={email}
              placeholder='Email address'
              required
            />
          </div>

          {/* Password */}
          <div className='flex items-center gap-3 bg-white/15 border border-white/28 rounded-full px-4 h-[46px]'>
            <svg className='w-4 h-4 text-white/70 shrink-0' fill='none' stroke='currentColor' strokeWidth={2} viewBox='0 0 24 24'>
              <rect x='3' y='11' width='18' height='11' rx='2' ry='2' />
              <path strokeLinecap='round' strokeLinejoin='round' d='M7 11V7a5 5 0 0 1 10 0v4' />
            </svg>
            <input
              className='bg-transparent outline-none text-white placeholder:text-white/55 text-sm w-full'
              type='password'
                onChange={e => setPassword(e.target.value)}
                value={password}
              placeholder='Password'
              required
            />
          </div>

          {/* Forgot Password — Login only */}
          {state === 'Login' && (
            <p onClick={() => navigate('/reset-password')} className='text-right text-xs text-white/75 cursor-pointer hover:text-white underline underline-offset-2 transition-colors'>
              Forgot password?
            </p>
          )}

          {/* Submit */}
          <button
            type='submit'
            className='mt-2 w-full h-[46px] rounded-full bg-white text-indigo-600 font-medium text-sm hover:bg-white/90 active:scale-[0.98] transition-all'
          >
            {state === 'Sign Up' ? 'Create account' : 'Log in'}
          </button>
        </form>

        {/* Toggle */}
        <p className='text-center text-xs text-white/68 mt-5'>
          {state === 'Sign Up' ? 'Already have an account?' : "Don't have an account?"}
          {' '}
          <span
            onClick={() => setState(state === 'Sign Up' ? 'Login' : 'Sign Up')}
            className='text-white underline underline-offset-2 cursor-pointer hover:text-white/80 transition-colors'
          >
            {state === 'Sign Up' ? 'Log in' : 'Sign up'}
          </span>
        </p>

      </div>
    </div>
  )
}

export default Login
