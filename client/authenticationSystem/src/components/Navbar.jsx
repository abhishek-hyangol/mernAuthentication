import { useNavigate } from 'react-router-dom'
import {assets} from '../assets/assets'
import { useContext,useState } from 'react';
import { AppContext } from '../context/AppContext';


const Navbar = () => {

    const navigate = useNavigate();
    const {isLoggedIn, setIsLoggedIn,setUserData,userData} = useContext(AppContext);
    const [open, setOpen] = useState(false)
    
    const userName = userData?.userData?.name || 'Developer'
    const firstLetter = userName.charAt(0).toUpperCase()
    const isVerified = userData?.userData?.isAccountVerified;

  return (
    <div className='w-full flex justify-between items-center p-4 sm:p-6 sm:px-24 absolute top-0'>
      <img src={assets.logo} alt='logo' className='w-28 sm:w-32' />
      {isLoggedIn ?
        <div className="absolute top-6 right-6">
          <div
            onClick={() => setOpen(!open)}
            className="w-10 h-10 rounded-full bg-indigo-600 text-white 
                       flex items-center justify-center cursor-pointer font-semibold"
          >
            {firstLetter}
          </div>

          {/* Dropdown */}
          {open && (
            <div className="absolute right-0 mt-2 w-44 bg-white 
                            border rounded-lg shadow-lg text-sm">
              
              <div className="px-4 py-2 border-b">
                <p className="font-medium">{userName}</p>
              </div>

              <div className="px-4 py-2 hover:bg-gray-100 cursor-pointer" onClick={() => navigate('/email-verify')}>
                {isVerified ? (
                  <span className="text-green-600">✔ Verified</span>
                ) : (
                  <span className="text-orange-600" >⚠ Verify Account</span>
                )}
              </div>

              <div
                onClick={() => {
                  setIsLoggedIn(false);
                  setUserData(false);
                  navigate('/');
                }}
                className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-red-600"
              >
                Logout
              </div>
            </div>
          )}
        </div>
       :
      <button onClick={() => navigate('/login')} className='flex items-center ap-2 border border-gray-500 rounded-full px-6 py-2 text-gray-800 hover:bg-gray-100 transition-all'>Login <img src={assets.arrow_icon} alt='arrow_icon'/></button>}
    </div>
  )
}

export default Navbar
