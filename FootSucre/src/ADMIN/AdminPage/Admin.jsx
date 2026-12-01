import { Outlet } from 'react-router-dom'
import NavBarAdmin from '../NavBarAdmin/NavBarAdmin'
import { useEffect, useRef, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import HuitiemeAdmin from '../ComponentsAdmin/FinalTour/HuitiemeAdmin'
import QuartAdmin from '../ComponentsAdmin/FinalTour/QuartAdmin'
import DemiAdmin from '../ComponentsAdmin/FinalTour/DemiAdmin'
import FinaleAdmin from '../ComponentsAdmin/FinalTour/FinaleAdmin'
import Notif from '../ComponentsAdmin/Autres/Notif'


export default function Admin() {

  const [data, setData] = useState()
  const [tournoiEnCour, setTournoiEnCour] = useState([]);

  useEffect(() => {
    try {
      axios.get("http://localhost:5000/getTournois").then((res) => setTournoiEnCour(res.data));
    } catch (error) {
      console.log(error);
    }
  }, []);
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


  const [endMatch, setEndMatch] = useState([])
  const [error, setError] = useState(false)
  const [notif, setNotif] = useState(false)
  const [alert, setAlert] = useState('')
  useEffect(() => {
    axios.get('http://localhost:5000/peutPasserAuHuitieme')
      .then(res => setEndMatch(res.data))
  }, [])
  console.log(endMatch.length)
  const passerAuHuitieme = () => {
    if (endMatch.length == 0) {
      try {
        axios.put('http://localhost:5000/equipe-qualifie').then(res => {
          if (res.data === 'OK') {
            axios.put('http://localhost:5000/passerAuHuitieme').then(res => alert(res.data))
            location.reload()
          } else {
            alert(res.data)
          }
        }
        )
      } catch (error) {
        console.log(error)
      }
    } else {
      setAlert('Les matchs de la quart de finale ne sont pas tous terminé')
      setNotif(true)
      setError(true)
    }
  }
  const [phase, setPhase] = useState()
  useEffect(() => {
    try {
      axios.get('http://localhost:5000/getPhaseTournois')
        .then(res => setPhase(res.data))
    } catch (error) {
      console.log(error)
    }
  }, [])

  /*Gère l'état du menu caché */
  const [open, setOpen] = useState(false)
  const restRef = useRef(null)

  const toggle = (e) => {
    e.stopPropagation()
    setOpen(open => !open)
  }
  //Ferme le menu si on click en dehors du menu
  const clickOutside = (event) => {
    event.stopPropagation()
    if (restRef.current && !restRef.current.contains(event.target)) {
      setOpen(false)
    }
  }
  useEffect(() => {
    document.addEventListener('click', clickOutside)
    return () => {
      document.removeEventListener('click', clickOutside)
    }
  }, [])

  return (
    <>
      {phase === 'classement' ?
        <div className='admin min-h-screen flex justify-between relative'>
          <NavBarAdmin restRef={restRef} toggle={toggle} open={open} />
          <div className='w-full overflow-auto max-h-screen'>
          <Notif notif={notif} alert={alert} setNotif={setNotif} error={error}/>
            <Outlet />
            <div className='w-full text-center pb-10'>
              <button disabled={tournoiEnCour.length === 0} className='px-4 py-1 bg-orange-600 rounded-lg hover:bg-orange-700 mt-4' onClick={passerAuHuitieme}>Passer à la huitieme de finale</button>
            </div>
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



