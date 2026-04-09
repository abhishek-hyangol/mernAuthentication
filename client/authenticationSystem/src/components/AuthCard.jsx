import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom'

const AuthCard = ({ children }) => {
  const navigate = useNavigate()
  return (
    <div className='flex items-center justify-center min-h-screen px-6 sm:px-0 bg-gradient-to-br from-blue-200 via-purple-300 to-purple-400'>
      <img
        src={assets.logo}
        alt='Logo'
        onClick={() => navigate('/')}
        className='absolute left-5 sm:left-20 top-5 w-28 sm:w-32 cursor-pointer'
      />
      <div className='w-full max-w-md bg-white/10 border border-white/35 rounded-2xl px-8 py-10'>
        {children}
      </div>
    </div>
  )
}

export default AuthCard