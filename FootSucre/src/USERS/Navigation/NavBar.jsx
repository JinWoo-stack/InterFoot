import {NavLink} from 'react-router-dom'
import {HomeIcon, Bars3Icon, ArrowLeftIcon, CalendarDaysIcon, ListBulletIcon, ClipboardDocumentListIcon} from '@heroicons/react/20/solid'
import { useEffect, useState } from 'react'
import SearchBar from '../ComponentsUsers/Autres/SearchBar'
export default function NavBar({open, toggle, restRef}){

    /*const images = ['bol.jpg', 'bol1.jpg', 'bol2.jpg']
    const [imageIndex, setImageIndex] = useState(0)
    useEffect(() => {
        const interval = setInterval(() => {
            setImageIndex((prevIndex) => ((prevIndex + 1) % images.length))
        }, 5000)
        return () => {
            clearInterval(interval) 
        }
    },[])*/
    
    return ( 
        <>
        {/*Naviagtion sur les écrans plus grand*/}
        <div className='navBar'>
        <div className={' flex justify-between h-auto text-white w-full'} >
            <div className='ml-14 flex flex-col justify-center items-center'>
                <img className='w-[140px] h-[100px]' src="IspmClash.png" alt="Logo de footsucré" />
                <p className='font-semibold italic text-blue-800 text-lg'>Le terrain, seul juge des rivalités !</p>
            </div>
            <div className='flex flex-col gap-5' >
                <nav className='nav flex gap-12 items-center justify-end mr-10 mt-2  px-6 py-2 rounded-lg'>
                    <NavLink className='flex gap-2 hover:text-green-600 hover:underline py-1 px-2 font-semibold  rounded-lg' to='/'> Accueil</NavLink>
                    <NavLink className='flex gap-2 hover:text-green-600 hover:underline py-1 px-2 font-semibold  rounded-lg' to='/phase'>Phases</NavLink>
                    <NavLink className='flex gap-2 hover:text-green-600 hover:underline py-1 px-2 font-semibold  rounded-lg' to='/resultat'> Résultats</NavLink>
                    <NavLink className='flex gap-2 hover:text-green-600 hover:underline py-1 px-2 font-semibold  rounded-lg' to='/calendrier'>Calendrier</NavLink>
                </nav>
            </div>
        </div>
        
        </div>
        {/* Navigation sur les petits écrans */}
        <nav className='horsClick'>
            <div className='menu hidden p-3 text-white overflow-hidden bg-cover w-full '>
                <div className='flex justify-between'>
                    <div className='flex flex-col gap-8 h-auto'>
                        <h1 className=' flex justify-center cursor-pointer h-7 w-[80px] font-semibold pl-1 ' onClick={toggle}>Menu<Bars3Icon className='mt-1 ml-1 w-5 h-5' /></h1>
                    </div>
                    <div className='flex flex-col justify-center items-center'>
                        <img className='w-[120px] h-[80px]' src="IspmClash.png" alt="Logo de footsucré" />
                        <p className='font-semibold italic text-blue-800 text-sm'>Le terrain, seul juge des rivalités !</p>
                    </div>
                </div>
            </div>
            
            <div ref={restRef} className={open ? 'flex flex-col justify-center w-[220px] h-[230px] rounded-lg py-2 navBar2 z-50' : 'hidden'}>
                <nav className='mx-auto'>
                    <NavLink onClick={toggle} className="flex gap-2 m-2 w-[85%] hover:text-green-600 hover:underline p-1 rounded-xl" to='/'><HomeIcon className='w-6 h-6  mx-1'/> Accueil</NavLink>
                    <NavLink onClick={toggle} className="flex gap-2 m-2 w-[85%] hover:text-green-600 hover:underline p-1 rounded-xl" to='/phase'><ListBulletIcon className='w-6 h-6 mx-1'/>Phases</NavLink>
                    <NavLink onClick={toggle} className="flex gap-2 m-2 w-[85%] hover:text-green-600 hover:underline p-1 rounded-xl" to='/resultat'><ClipboardDocumentListIcon className='w-6 h-6 mx-1'/>Résultats</NavLink>
                    <NavLink onClick={toggle} className="flex gap-2 m-2 w-[85%] hover:text-green-600 hover:underline p-1 rounded-xl" to='/calendrier'><CalendarDaysIcon className='w-6 h-6 mx-1' />Calendrier</NavLink>
                </nav>
            </div>
        </nav>
        <SearchBar />
    </>
    )

}