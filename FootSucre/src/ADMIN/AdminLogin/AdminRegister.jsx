import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'

export default function AdminRegister() {

    const [registerInfo, setRegisterInfo] = useState({
        username : '',
        password : ''
    })
    const [registerStatus, setRegisterStatus] = useState(false)
    const handleChange = (e) => {
        setRegisterInfo(prev => ({...prev, [e.target.name] : e.target.value}))
    }
    const navigate = useNavigate()
    const register = (e) => {
        e.preventDefault()
        if(registerInfo.username === '' || registerInfo.password === ''){
            setRegisterStatus('Il faut remplir tout les champs')
        } else {

        try {
            axios.post('http://localhost:5000/register', {username : registerInfo.username, password : registerInfo.password})
            .then(res => setRegisterStatus(res.data.status))
            if(registerStatus === 'success'){
                navigate('/adminLoggin')
            }else{
                return
            }
        } catch (error) {
            console.log('Erreur lors de l\'enregistrement de l\'admin')
        }
    }
    }
    

    return (
        <div className=' w-full h-screen bg-zinc-900 flex flex-col justify-center items-center gap-3'>
            <div className='flex flex-col gap-5 text-black justify-center items-center bg-white w-[500px] h-[300px] rounded-xl border'>
                <p className='text-sm font-bold'>ENREGISTRER UN ADMIN</p>
                <div><input className=' px-3 w-[300px] h-10 border-b border-black bg-transparent text-black' name='username' onChange={handleChange} type="text" placeholder='Username'/></div>
                <div><input className=' px-3 w-[300px] h-10 border-b border-black bg-transparent text-black' name='password' onChange={handleChange} type="password" placeholder='Password'/></div>
                <div><button className='font-semibold' onClick={register}>Sign-in</button></div>
                {registerStatus && <p className={registerStatus === 'success' ? 'text-lg font-semibold text-green-700' : 'text-lg font-semibold text-red-700'}>{registerStatus}</p>}
            </div>
                <button onClick={() => navigate('/admin/page/creation')} className='px-2 bg-amber-700 rounded hover:bg-amber-600'>Revenir à la page Admin</button>
        </div>
    )
}
