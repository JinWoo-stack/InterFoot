import { NavLink, Outlet, useNavigate} from "react-router-dom"
import { Bars3Icon } from '@heroicons/react/20/solid'
export default function NavBarAdmin({open, toggle, restRef}) {
  
  const register = useNavigate()

  return (<>
    <Bars3Icon onClick={toggle} className="w-5 h-5 mt-3 ml-3 laptop:hidden"/>
    <div ref={restRef} className={ open ? "navAdmin w-[200px] laptop:w-[300px] absolute laptop:relative overflow-auto z-50 h-auto top-0 bottom-0 " : "navAdmin hidden laptop:block w-[200px] laptop:w-[300px] relative"}>
        <h1 className="text-black text-center font-bold mt-3">ADMIN</h1>
        <nav className='text-sm flex flex-col gap-6 items-center laptop:text-lg justify-center pt-2'>
          <NavLink onClick={toggle} className='px-2' to="/admin/page/creation" >Créer un match</NavLink>
          <NavLink onClick={toggle} className='px-2' to="/admin/page/resultats" >Resultats</NavLink>
          <NavLink onClick={toggle} className='px-2' to="/admin/page/stats" >Tournois</NavLink>
        </nav>
        <img className='w-[140px] h-[120px] mx-auto mt-10 rounded' src="../../public/logo_ispm.png" alt="logo-ispm" />
        <button className="fixed px-4 bg-white text-gray-600 font-semibold rounded hover:bg-gray-400 bottom-3 left-3" onClick={() => register('/admin/page/register')}>S'inscrire</button>
    </div>
    </>)
}
