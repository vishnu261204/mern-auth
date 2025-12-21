import React, { use } from 'react'
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'
import { useContext } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify'
import { useEffect } from 'react'

const EmailVerify = () => {

    axios.defaults.withCredentials = true;

    const { backendUrl, isloggedin, userdata, GetUserData } = useContext(AppContext);

    const navigate = useNavigate();
    const inputRefs = React.useRef([]);
    const handleInput = (e, index) => {
        if (e.target.value > 0 && index < inputRefs.current.length - 1) {
            inputRefs.current[index + 1].focus();
        }
    }

    const handleKeyDown = (e, index) => {
        if (e.key === 'Backspace' && !e.target.value && index > 0) {
            inputRefs.current[index - 1].focus();
        }
    }

    const handlePaste = (e) => {
        const pasteData = e.clipboardData.getData('Text').slice(0, 6).split('');
        pasteData.forEach((char, index) => {
            if (inputRefs.current[index]) {
                inputRefs.current[index].value = char;
            }
        });
        if (pasteData.length < 6) {
            inputRefs.current[pasteData.length].focus();
        } else {
            inputRefs.current[5].focus();
        }
        e.preventDefault();
    };
    const onSubmitHandler = async (e) => {
        try {
            e.preventDefault();
            const otpArray = inputRefs.current.map(input => input.value);
            const otp = otpArray.join('');
            if (otp.length !== 6) {
                return toast.error('Please enter the 6-digit OTP');
            }

            const { data } = await axios.post(backendUrl + '/api/auth/verify-account', { otp }, { withCredentials: true });
            console.log('verify-account response:', data);
            if (data && data.success) {
                toast.success(data.message);
                GetUserData();
                navigate('/');
            } else {
                toast.error(data?.message || 'Invalid or expired OTP');
            }
        } catch (error) {
            console.error('verify-account error:', error);
            toast.error(error?.response?.data?.message || error.message || "Error verifying email");
        }
    };
    useEffect(() => {
        isloggedin && userdata && userdata.isAccountVerified && navigate('/');
    }, [isloggedin, userdata]);
    return (
        <div className='flex items-center justify-center min-h-screen 
        bg-gradient-to-br from-blue-200 to-purple-400 '>
            <img onClick={() => navigate('/')} src={assets.logo} alt="" className='absolute left-5 sm:left-20 top-5 w-28 sm:w-32 cursor-pointer' />
            <form className='bg-slate-900 p-8 rounded-lg shadow-lg w-96 text-sm' onSubmit={onSubmitHandler}>
                <h1 className='text-white text-2xl font-semibold text-center mb-4'>Email Verification</h1>
                <p className='text-center mb-6 text-indigo-300'>Enter the verification code sent to your email.</p>
                <div className='flex justify-between mb-8' onPaste={handlePaste}>
                    {Array(6).fill(0).map((_, index) => (
                        <input key={index} type="text" maxLength="1" required
                            className='w-12 h-12 bg-[#333A5C] text-white text-center text-xl rounded-md'
                            ref={e => inputRefs.current[index] = e}
                            onInput={(e) => handleInput(e, index)}
                            onKeyDown={(e) => handleKeyDown(e, index)} />
                    ))}
                </div>
                <button className='w-full py-3 bg-gradient-to-r from-indigo-500 to-indigo-900 text-white rounded-full'>verify Email</button>
                <button type='button' onClick={async () => {
                    try {
                        const { data } = await axios.post(backendUrl + '/api/auth/send-verify-otp', {}, { withCredentials: true });
                        console.log('send-verify-otp response:', data);
                        if (data && data.success) toast.success(data.message);
                        else toast.error(data?.message || 'Failed to resend OTP');
                    } catch (err) {
                        console.error('send-verify-otp error:', err);
                        toast.error(err?.response?.data?.message || err.message || 'Failed to resend OTP');
                    }
                }} className='w-full mt-3 py-3 bg-gray-700 text-white rounded-full'>Resend OTP</button>
            </form>
        </div>
    )
}

export default EmailVerify
