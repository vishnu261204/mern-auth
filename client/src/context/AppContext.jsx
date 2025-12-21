import axios from 'axios';
import { createContext, useEffect, useState } from 'react'
import { toast } from 'react-toastify';

// send cookies with requests by default
axios.defaults.withCredentials = true;

export const AppContext = createContext()

// Configure your backend URL here. Examples:
// - '' (empty)  -> use Vite dev server proxy and call /api/... (recommended for dev)
// - 'http://localhost:5000' -> call backend directly on port 5000
// Edit the `BACKEND_URL` value below to switch behavior.
export const BACKEND_URL = '';

export const AppProvider = ({ children }) => {
    // priority: environment variable > BACKEND_URL constant > proxy (empty)
    const backendUrl = import.meta.env.VITE_BACKEND_URL || BACKEND_URL || '';
    const [isloggedin, setIsloggedin] = useState(false);
    const [userdata, setUserdata] = useState(false);
    
    const getAuthStatus = async () => {
        try {
            const {data} = await axios.get(`${backendUrl}/api/auth/is-auth`, {withCredentials: true});
            if (data.success) {
                setIsloggedin(true);
                GetUserData();
            }
        } catch (error) {
            // If the user is not authenticated, the server returns 401 — treat as unauthenticated silently
            const status = error?.response?.status;
            if (status === 401) {
                setIsloggedin(false);
                setUserdata(false);
                return;
            }
            toast.error(error.message || "Error fetching auth status");
        }
    }

    const GetUserData = async () => {
        try {
            const {data} = await axios.get(`${backendUrl}/api/user/data`, { withCredentials: true })
            if (data.success) {
                setUserdata(data.userdata);
            } else {
                toast.error(data.message);
            }
        } catch (error) {
            console.error("Error fetching user data:", error?.response?.data || error.message || error);
            toast.error(error?.response?.data?.message || error.message || "Failed to fetch user data");
        }
    };

    useEffect(() => {
        getAuthStatus();
    }, []);
    const appData = {
        backendUrl,
        isloggedin,setIsloggedin,
        userdata,setUserdata,
        GetUserData
    };
    return (
        <AppContext.Provider value={appData}>
            {children}
        </AppContext.Provider>
    );
}