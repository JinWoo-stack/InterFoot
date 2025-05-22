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
    try{
      axios.post('http://localhost:5000/adminPage', {username: inputUsername.username ,password: inputPassword.password})
      .then(response => {
        sessionStorage.setItem("Loggin", response.data)
        navigate('/admin/page/creation')
      }).catch(err => {
        setL(err.response.data.error)
        console.log(err.response.data)
      }
      )

    } catch(err){
      console.log(err)
    }
  }
console.log(inputUsername, inputPassword)
  return (
    <div className='w-[480px] my-[100px] mx-auto text-center p-8 bg-lime-950 rounded-md'>
      <h1>Login Admin</h1>
      <form >
        <div className='my-2'>
          <input onChange={(e) => setInputUsername({username : e.target.value})} className='bg-transparent border-b-2 p-2 w-[60%] border-slate-600 text-slate-600' type="text" name='username' placeholder='Pseudo'/>
        </div>

        <div className='my-2'>
          <input onChange={(e) => setInputPassword({ password : e.target.value})} className='bg-transparent border-b-2 p-2 w-[60%] border-slate-600 text-slate-600' type="password" name='password' placeholder='Mot de passe'/>
        </div>
        {l && <p className='font-bold text-red-800'>{l}</p>}
        <button onClick={handleSubmit}>Envoyer</button>
      </form>
    </div>
  )
}
