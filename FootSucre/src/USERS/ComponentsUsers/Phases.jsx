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
        case 'huitieme':
            return <div className='mt-10'><Huitieme /></div>
        case 'quart':
            return <div className='mt-10'><Quart /></div>
        case 'demi':
            return <div className='mt-10'><Demi /></div>
        case 'finale':
            return <div className='mt-10'><Finale /></div>
        default:
            return <div className='mt-10'><Classement /></div>
    }
}


