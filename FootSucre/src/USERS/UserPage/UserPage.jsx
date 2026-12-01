import { Routes, Route, Outlet } from 'react-router-dom'
import Home from '../ComponentsUsers/Home.jsx'
import Phases from '../ComponentsUsers/Phases.jsx'
import Resultats from '../ComponentsUsers/Resultats.jsx'
import Calendrier from '../ComponentsUsers/Calendrier.jsx'
import NavBar from '../Navigation/NavBar'
import { useEffect, useRef, useState } from 'react'
import About from '../ComponentsUsers/Autres/About.jsx'
import Tirage from '../ComponentsUsers/Tirage.jsx'
import Footer from '../ComponentsUsers/Autres/Footer.jsx'
import NotFound from '../../ADMIN/NotFound.jsx'

export default function UserPage() {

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
            {/*NAVIGATION POUR LES UTILISATEURS SIMPLES */}
            <Routes>
                <Route element={
                    <>
                        <NavBar restRef={restRef} open={open} toggle={toggle} />
                        <div >
                            <Outlet />
                        </div>
                    </>
                }>
                    <Route path='/' element={<Home />} />
                    <Route path='/phases' element={<><Phases /><Footer /></>} />
                    <Route path='/resultats' element={<Resultats />} />
                    <Route path='/calendrier' element={<Calendrier />} />
                    <Route path='/tirage' element={<Tirage />} />
                </Route>
                <Route path='/apropos' element={<About />} />
                <Route path='*' element={<NotFound/>}/>
            </Routes>
        </>
    )
}
