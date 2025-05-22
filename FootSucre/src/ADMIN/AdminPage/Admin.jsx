import { Outlet } from 'react-router-dom'
import NavBarAdmin from '../NavBarAdmin/NavBarAdmin'
import { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import HuitiemeAdmin from '../ComponentsAdmin/FinalTour/HuitiemeAdmin'
import QuartAdmin from '../ComponentsAdmin/FinalTour/QuartAdmin'
import DemiAdmin from '../ComponentsAdmin/FinalTour/DemiAdmin'
import FinaleAdmin from '../ComponentsAdmin/FinalTour/FinaleAdmin'


export default function Admin() {

  const [data, setData] = useState()
  const navigate = useNavigate()
  useEffect(() => {
    const token = sessionStorage.getItem('Loggin')
  console.log(token)

    if (!token) {
      navigate('/')
    }
    axios.get('http://localhost:5000/adminSecure', {
      headers: {
        Authorization: `Bearer ${token}`
      },
    })
      .then(res => setData(res.data))
      .catch(err => {
        console.log(err)
        if (err.response && err.response.status == 401 || err.response.status == 403) {
          sessionStorage.removeItem(('Loggin'))
          navigate('/adminLogin')
        }
      })
  }, [navigate])
  

  const [phase, setPhase] = useState()
  useEffect(() => {
    try {
      axios.get('http://localhost:5000/getPhaseTournois')
        .then(res => setPhase(res.data))
    } catch (error) {
      console.log(error)
    }
  }, [])

  const passerAuHuitieme = () => {
    try {
      axios.put('http://localhost:5000/equipe-qualifie').then(res => {
        if (res.data === 'OK') {
          axios.put('http://localhost:5000/passerAuHuitieme').then(res => alert(res.data))
        } else {
          alert(res.data)
        }
      }
      )
    } catch (error) {
      console.log(error)
    }
  }
console.log('first')
  return (
    <>
      {phase === 'classement' ?
          <div className='admin min-h-screen'>
            <NavBarAdmin />
            <Outlet />
            <div>
              <button onClick={passerAuHuitieme}>Passer à la huitieme de finale</button>
            </div>
          </div> :
          phase === 'huitieme' ?
            <HuitiemeAdmin /> :
            phase === 'quart' ?
              <QuartAdmin /> :
              phase === 'demi' ?
                <DemiAdmin /> :
                phase === 'finale' ?
                  <FinaleAdmin /> : undefined
      }
    </>
  )
}



