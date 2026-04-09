import { useContext, useState, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'
import { toast } from 'react-toastify'
import axios from 'axios'
import AuthCard from '../components/AuthCard'
import AuthStepHeader from '../components/AuthStepHeader'
import OtpInput from '../components/OtpInput'
import { useEffect } from 'react'

axios.defaults.withCredentials = true

const EmailVerify = () => {
  const navigate = useNavigate()
  const { backendUrl, userData, fetchUserData } = useContext(AppContext)

  const [otp, setOtp] = useState(['', '', '', '', '', ''])

  const handleResend = useCallback(async () => {
    try {
      const { data } = await axios.post(backendUrl + '/api/auth/send-verify-otp')
      if (data.success) toast.success(data.message)
      else toast.error(data.message)
    } catch (err) {
      toast.error(err.response?.data?.message || 'Something went wrong')
    }
  }, [backendUrl])

  useEffect(() => {
    handleResend()
  }, [handleResend])

  const handleVerify = async (e) => {
    e.preventDefault()
    const otpValue = otp.join('')
    if (otpValue.length < 6) return toast.error('Please enter the complete 6-digit OTP')
    try {
      const { data } = await axios.post(backendUrl + '/api/auth/verify-account', { otp: otpValue })
      if (data.success) {
        toast.success(data.message)
        await fetchUserData()   
        navigate('/')
      } else {
        toast.error(data.message)
      }
    } catch (err) {
      console.log("ERROR on handleVerify:",err)
      toast.error(err.response?.data?.message || 'Something went wrong')
    }
  }


  const mailIcon = (
    <>
      <rect x='2' y='4' width='20' height='16' rx='2' />
      <path strokeLinecap='round' strokeLinejoin='round' d='m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7' />
    </>
  )

  return (
    <AuthCard>
      <AuthStepHeader
        icon={mailIcon}
        title='Verify your email'
        subtitle={`Enter the 6-digit code sent to ${userData?.email ?? 'your email'}`}
      />

      <form className='flex flex-col gap-3' onSubmit={handleVerify}>
        <OtpInput otp={otp} setOtp={setOtp} />
        <button type='submit' className='mt-2 w-full h-[46px] rounded-full bg-white text-indigo-600 font-medium text-sm hover:bg-white/90 active:scale-[0.98] transition-all'>
          Verify email
        </button>
      </form>

      <p className='text-center text-xs text-white/68 mt-5'>
        Didn't receive it?{' '}
        <span onClick={handleResend} className='text-white underline underline-offset-2 cursor-pointer hover:text-white/80 transition-colors'>
          Resend OTP
        </span>
      </p>
    </AuthCard>
  )
}

export default EmailVerify