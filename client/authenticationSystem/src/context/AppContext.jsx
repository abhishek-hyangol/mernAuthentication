import { createContext, useState } from "react";
import axios from 'axios';

export const AppContext = createContext()

export const AppContextProvider = (props) => {

    const backendUrl = import.meta.env.VITE_BACKEND_URL
    const [isLoggedIn, setIsLoggedIn] = useState(false)
    const [userData, setUserData] = useState(false)

    const fetchUserData = async (e) => {
      try {
        const {data} = await axios.get(backendUrl + '/api/user/data');
        data.success ? setUserData(data) : console.error(data.message)
      } catch (error) {
        console.error(
          error.response?.data?.message || 'Something went wrong'
        )
      }
    }


    const value ={
        backendUrl,
        isLoggedIn, setIsLoggedIn,
        userData,setUserData,fetchUserData
    }

    return (
        <AppContext.Provider value={value}>
            {props.children}
        </AppContext.Provider>
    )
}