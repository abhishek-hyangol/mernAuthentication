const AuthStepHeader = ({ icon, title, subtitle }) => (
  <div className='flex flex-col items-center mb-7'>
    <div className='w-12 h-12 rounded-xl bg-white/20 border border-white/40 flex items-center justify-center mb-4'>
      <svg className='w-6 h-6 text-white' fill='none' stroke='currentColor' strokeWidth={2} viewBox='0 0 24 24'>
        {icon}
      </svg>
    </div>
    <h2 className='text-2xl font-medium text-white'>{title}</h2>
    <p className='text-sm text-white/70 mt-1'>{subtitle}</p>
  </div>
)

export default AuthStepHeader