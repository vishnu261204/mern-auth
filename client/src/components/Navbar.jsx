import React, { useContext } from 'react'
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'
import { toast } from 'react-toastify'
import axios from 'axios'

const NavBar = () => {

    const navigate = useNavigate();
    const { userdata, backendUrl, setUserdata, setIsloggedin } = useContext(AppContext);

    console.log("Navbar userdata:", userdata);

    const sendVerificationOtp = async () => {
        try {
            axios.defaults.withCredentials = true;
            const { data } = await axios.post(`${backendUrl}/api/auth/send-verify-otp`);
            if (data.success) {
                navigate('/email-verify');
                toast.success(data.message);
            } else {
                toast.error(data.message);
            }
        } catch (error) {
            toast.error(error.message || "Error sending verification OTP");
        }
    };


    const logout = async () => {
        try {
            axios.defaults.withCredentials = true;
            const { data } = await axios.post(`${backendUrl}/api/auth/logout`);
            data.success && setIsloggedin(false);
            data.success && setUserdata(false);
            navigate('/');
        } catch (error) {
            toast.error(error.message || "Error during logout");
        }
    };

    return (
        <div className='w-full flex justify-between items-center p-4 sm:p-6 sm:px-24 absolute top-0'>
            <img src={assets.logo} alt="Logo" className='w-28 sm:w-32' />
            {userdata && userdata.name ?
            <div className='w-8 h-8 flex justify-center items-center rounded-full bg-black 
            text-white relative group'>
                {userdata.name[0].toUpperCase()}
                <div className='absolute hidden group-hover:block top-0 right-0
                z-10 text-black rounded pt-10'>
                    <ul className='list-none m-0 p-2 bg-gray-100 text-sm'>
                        {!userdata.isAccountVerified && <li className='py-1 px-2 
                        hover:bg-gray-200 cursor-pointer'
                        onClick={sendVerificationOtp}>Verify Email</li>}
                        <li className='py-1 px-2 hover:bg-gray-200 
                        cursor-pointer pr-10' onClick={logout}>Logout</li>
                    </ul>
                </div>
            </div> :
            <button onClick={()=>navigate('/login')} 
            className='flex items-center gap-2
            border border-gray-500 rounded-full px-6 py-2 
            text-gray-800 hover:bg-gray-100 
            transition-all'>Login <img src={assets.arrow_icon} alt="" /></button>}
            </div>
    )
}

export default NavBar
