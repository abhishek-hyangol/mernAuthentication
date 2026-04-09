import { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'
import { toast } from 'react-toastify'
import axios from 'axios'
import AuthCard from '../components/AuthCard'
import AuthStepHeader from '../components/AuthStepHeader'
import OtpInput from '../components/OtpInput'

axios.defaults.withCredentials = true

const ResetPassword = () => {
  const navigate = useNavigate()
  const { backendUrl } = useContext(AppContext)

  const [step, setStep] = useState(1)
  const [email, setEmail] = useState('')
  const [otp, setOtp] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  const handleSendOtp = async (e) => {
    e.preventDefault()
    try {
      const { data } = await axios.post(backendUrl + '/api/auth/send-reset-otp', { email })
      if (data.success) { toast.success(data.message); setStep(2) }
      else toast.error(data.message)
    } catch (err) {
      toast.error(err.response?.data?.message || 'Something went wrong')
    }
  }

  const handleResetPassword = async (e) => {
    e.preventDefault()
    if (newPassword !== confirmPassword) return toast.error('Passwords do not match')
    if (otp.length < 6) return toast.error('Please enter the 6-digit OTP')
    try {
      const { data } = await axios.post(backendUrl + '/api/auth/reset-password', {
        email, otp, newPassword
      })
      if (data.success) { toast.success(data.message); navigate('/login') }
      else toast.error(data.message)
    } catch (err) {
      toast.error(err.response?.data?.message || 'Something went wrong')
    }
  }

  const emailIcon = (
    <>
      <rect x='2' y='4' width='20' height='16' rx='2' />
      <path strokeLinecap='round' strokeLinejoin='round' d='m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7' />
    </>
  )
  const lockIcon = (
    <>
      <rect x='3' y='11' width='18' height='11' rx='2' ry='2' />
      <path strokeLinecap='round' strokeLinejoin='round' d='M7 11V7a5 5 0 0 1 10 0v4' />
    </>
  )
  const shieldIcon = (
    <path strokeLinecap='round' strokeLinejoin='round' d='M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z' />
  )
  const keyIcon = (
    <path strokeLinecap='round' strokeLinejoin='round' d='M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0 3 3L22 7l-3-3m-3.5 3.5L19 4' />
  )

  const inputField = (type, value, onChange, placeholder, icon = lockIcon, readOnly = false) => (
    <div className={`flex items-center gap-3 border border-white/28 rounded-full px-4 h-[46px] ${readOnly ? 'bg-white/8 opacity-70' : 'bg-white/15'}`}>
      <svg className='w-4 h-4 text-white/70 shrink-0' fill='none' stroke='currentColor' strokeWidth={2} viewBox='0 0 24 24'>
        {icon}
      </svg>
      <input
        className='bg-transparent outline-none text-white placeholder:text-white/55 text-sm w-full disabled:cursor-not-allowed'
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        readOnly={readOnly}
        disabled={readOnly}
        required={!readOnly}
      />
      {readOnly && (
        <svg className='w-3.5 h-3.5 text-white/40 shrink-0' fill='none' stroke='currentColor' strokeWidth={2} viewBox='0 0 24 24'>
          <rect x='3' y='11' width='18' height='11' rx='2' ry='2' />
          <path strokeLinecap='round' strokeLinejoin='round' d='M7 11V7a5 5 0 0 1 10 0v4' />
        </svg>
      )}
    </div>
  )

  return (
    <AuthCard>
      {/* Step dots */}
      <div className='flex justify-center gap-2 mb-7'>
        {[1, 2].map(i => (
          <span key={i} className={`w-2 h-2 rounded-full transition-all ${i <= step ? 'bg-white' : 'bg-white/30'}`} />
        ))}
      </div>

      {step === 1 && (
        <>
          <AuthStepHeader icon={emailIcon} title='Forgot password?' subtitle='Enter your email to receive a 6-digit OTP' />
          <form className='flex flex-col gap-3' onSubmit={handleSendOtp}>
            <div className='flex items-center gap-3 bg-white/15 border border-white/28 rounded-full px-4 h-[46px]'>
              <svg className='w-4 h-4 text-white/70 shrink-0' fill='none' stroke='currentColor' strokeWidth={2} viewBox='0 0 24 24'>
                {emailIcon}
              </svg>
              <input
                className='bg-transparent outline-none text-white placeholder:text-white/55 text-sm w-full'
                type='email' value={email} onChange={e => setEmail(e.target.value)}
                placeholder='Email address' required
              />
            </div>
            <button type='submit' className='mt-2 w-full h-[46px] rounded-full bg-white text-indigo-600 font-medium text-sm hover:bg-white/90 active:scale-[0.98] transition-all'>
              Send OTP
            </button>
          </form>
        </>
      )}

      {step === 2 && (
        <>
          <AuthStepHeader icon={shieldIcon} title='Reset password' subtitle='Enter the OTP sent to your email and set a new password' />
          <form className='flex flex-col gap-3' onSubmit={handleResetPassword}>

            {/* Read-only email carried from step 1 */}
            {inputField('email', email, null, 'Email address', emailIcon, true)}

            {/* OTP — plain text input (swap for your OtpInput component if preferred) */}
            <div className='flex items-center gap-3 bg-white/15 border border-white/28 rounded-full px-4 h-[46px]'>
              <svg className='w-4 h-4 text-white/70 shrink-0' fill='none' stroke='currentColor' strokeWidth={2} viewBox='0 0 24 24'>
                {keyIcon}
              </svg>
              <input
                className='bg-transparent outline-none text-white placeholder:text-white/55 text-sm w-full tracking-[0.25em]'
                type='text'
                inputMode='numeric'
                maxLength={6}
                value={otp}
                onChange={e => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                placeholder='6-digit OTP'
                required
              />
              <span className='text-white/40 text-xs shrink-0'>{otp.length}/6</span>
            </div>

            {inputField('password', newPassword, e => setNewPassword(e.target.value), 'New password')}
            {inputField('password', confirmPassword, e => setConfirmPassword(e.target.value), 'Confirm new password')}

            {/* Live password match indicator */}
            {confirmPassword.length > 0 && (
              <p className={`text-xs px-2 -mt-1 ${newPassword === confirmPassword ? 'text-green-300' : 'text-red-300'}`}>
                {newPassword === confirmPassword ? '✓ Passwords match' : '✗ Passwords do not match'}
              </p>
            )}

            <button
              type='submit'
              disabled={newPassword !== confirmPassword || otp.length < 6}
              className='mt-2 w-full h-[46px] rounded-full bg-white text-indigo-600 font-medium text-sm hover:bg-white/90 active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100'
            >
              Reset password
            </button>
          </form>

          <p className='text-center text-xs text-white/50 mt-2'>
            Wrong email?{' '}
            <span onClick={() => setStep(1)} className='text-white/70 underline underline-offset-2 cursor-pointer hover:text-white transition-colors'>
              Go back
            </span>
          </p>
        </>
      )}

      <p className='text-center text-xs text-white/68 mt-5'>
        Remember your password?{' '}
        <span onClick={() => navigate('/login')} className='text-white underline underline-offset-2 cursor-pointer hover:text-white/80 transition-colors'>
          Log in
        </span>
      </p>
    </AuthCard>
  )
}

export default ResetPassword