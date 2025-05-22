import axios from 'axios'
import React, { useEffect, useState } from 'react'
import Classement from './Phases/Classement'
import Huitieme from './Phases/Huitieme'
import Quart from './Phases/Quart'
import Demi from './Phases/Demi'
import Finale from './Phases/Finale'
import Footer from './Autres/Footer'

export default function Phases() {

    const [phase, setPhase] = useState()
    useEffect(() => {
        try {
            axios.get('http://localhost:5000/getPhaseTournois')
                .then(res => setPhase(res.data))
        } catch (error) {
            console.log(error)
        }
    }, [])
    switch (phase) {
        case 'classement': 
            return <div className='mt-10'><Classement /><Footer /></div>;
        case 'huitieme' : 
            return <div className='mt-10'><Huitieme /><Footer /></div>
        case 'quart' : 
            return <div className='mt-10'><Quart /><Footer /></div>
        case 'demi' : 
            return <div className='mt-10'><Demi /><Footer /></div>
        case 'finale' : 
            return <div className='mt-10'><Finale /><Footer /></div>  
        default :
            return <p className="text-sm text-center text-gray-800 bg-gray-500 p-4 rounded w-1/2 mx-auto tablet:text-xl tablet:mt-14 font-semibold font-sans">Pas encore de tournois en cours pour le moment. Nous vous suggerons de revenir plus tard</p>
    }
}


