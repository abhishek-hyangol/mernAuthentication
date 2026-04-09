import { useRef } from 'react'

const OtpInput = ({ otp, setOtp }) => {
  const inputRefs = useRef([])

  const handleChange = (index, value) => {
    if (!/^\d?$/.test(value)) return
    const updated = [...otp]
    updated[index] = value
    setOtp(updated)
    if (value && index < 5) inputRefs.current[index + 1]?.focus()
  }

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus()
    }
  }

  const handlePaste = (e) => {
    const pasted = e.clipboardData.getData('text').trim()
    if (/^\d{6}$/.test(pasted)) {
      setOtp(pasted.split(''))
      inputRefs.current[5]?.focus()
      e.preventDefault()
    }
  }

  return (
    <div className='flex justify-center gap-2' onPaste={handlePaste}>
      {otp.map((digit, i) => (
        <input
          key={i}
          ref={el => (inputRefs.current[i] = el)}
          className='w-11 h-12 text-center text-white text-xl font-medium bg-white/15 border border-white/28 rounded-xl outline-none focus:border-white/70 focus:bg-white/22 transition-all'
          type='text'
          inputMode='numeric'
          maxLength={1}
          value={digit}
          onChange={e => handleChange(i, e.target.value)}
          onKeyDown={e => handleKeyDown(i, e)}
          required
        />
      ))}
    </div>
  )
}

export default OtpInput