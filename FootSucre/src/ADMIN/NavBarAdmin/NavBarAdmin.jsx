import { NavLink, Outlet } from "react-router-dom"
export default function NavBarAdmin() {

 
  return (
    <div>
        <nav className='text-sm flex flex-col gap-2 items-center laptop:text-lg laptop:flex-row laptop:gap-20 justify-center pt-2'>
          <NavLink className='px-2' to="/admin/page/creation" >Créer un match</NavLink>
          <NavLink className='px-2' to="/admin/page/resultats" >Resultats</NavLink>
          <NavLink className='px-2' to="/admin/page/stats" >Tournois</NavLink>
        </nav>
    </div>
  )
}
