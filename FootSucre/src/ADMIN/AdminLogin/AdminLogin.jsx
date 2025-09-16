import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

export default function AdminLogin() {

  const [inputUsername, setInputUsername] = useState({
    username: ""
  })
  const [inputPassword, setInputPassword] = useState({
    password: ""
  })
  const navigate = useNavigate()
  const [error, setError] = useState(false)
  const [l, setL] = useState()
  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      axios.post('http://localhost:5000/adminPage', { username: inputUsername.username, password: inputPassword.password })
        .then(response => {
          sessionStorage.setItem("Loggin", response.data)
          navigate('/admin/page/creation')
        }).catch(err => {
          setL(err.response.data.error)
        }
        )

    } catch (err) {
      console.log(err)
    }
  }
  console.log(inputUsername, inputPassword)
  return (
    <div className='flex flex-col justify-center items-center h-screen bg-[url(bol2.jpg)] bg-cover'>
      <div className='w-[480px] laptop:w-[60%] my-[20px] mx-auto text-center px-8 rounded-md bg-black/70'>
      <img src="IspmClash.png" alt="Logo ISPM CLASH" className='w-28 h-24 mx-auto'/>
        <h1 className='font-bold font-mono mt-2 text-[15px] laptop:text-[20px]'>BIENVENUE ADMIN</h1> 
        <form >
          <div className='my-2'>
            <input onChange={(e) => setInputUsername({ username: e.target.value })} className='bg-transparent border-b-2 pl-5 py-2 my-3 w-[85%] laptop:w-[60%] border-black text-white' type="text" name='username' placeholder='Pseudo' />
          </div>

          <div className='my-2'>
            <input onChange={(e) => setInputPassword({ password: e.target.value })} className='bg-transparent border-b-2 pl-5 py-2 my-3 w-[85%] laptop:w-[60%] border-black text-white' type="password" name='password' placeholder='Password' />
          </div>
          {l && <p className='font-bold text-red-800'>{l}</p>}
          <button className='bg-orange-600 hover:bg-orange-500 font-sans font-bold px-[15px] rounded my-4' onClick={handleSubmit}>Login</button>
        </form>
      </div>
    </div>
  )
}
