import { NavLink, useNavigate } from "react-router-dom";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/20/solid";

export default function NavBarAdmin({ open, toggle, restRef }) {
  const register = useNavigate();

  return (
    <div>
      {/* Bouton */}
      <Bars3Icon
        onClick={toggle}
        className="fixed w-10 h-10 mt-3 ml-3 text-green-500 hover:text-green-400 laptop:hidden cursor-pointer transition-all duration-300 z-50 "
      />

      {/* Overlay pour mobile */}
      {open && (
        <div
          onClick={toggle}
          className="fixed inset-0 bg-black/40 z-40 laptop:hidden"
        />
      )}

      {/* NAVBAR ADMIN */}
      <div
        ref={restRef}
        className={`
          fixed top-0 left-0 max-h-screen  z-50 flex flex-col 
          w-64 bg-gradient-to-b from-[#0b1f15] via-[#0a2a19] to-[#031008]
          border-r border-green-800 shadow-[0_0_20px_rgba(0,255,100,0.1)]
          transform transition-transform duration-500 ease-in-out
          ${open ? "translate-x-0" : "-translate-x-full"} 
          laptop:translate-x-0 laptop:relative laptop:w-[300px]
        `}
      >
        {/* HEADER DU MENU */}
        <div className="flex flex-col items-center pt-6 border-b border-green-800/40 pb-6 relative">
          {/* Bouton fermer pour mobile */}
          <XMarkIcon
            onClick={toggle}
            className="w-6 h-6 absolute top-3 right-3 cursor-pointer text-red-500 laptop:hidden"
          />
          <img
            src="../../public/logo_ispm.png"
            alt="logo-ispm"
            className="w-[90px] h-[90px] rounded-full border-4 border-green-600 shadow-[0_0_15px_rgba(0,255,120,0.4)] hover:scale-105 transition-all duration-300"
          />
          <h1 className="text-green-400 text-lg laptop:text-xl font-extrabold mt-3 tracking-widest drop-shadow-lg uppercase">
            Admin
          </h1>
          <p className="text-gray-400 text-xs tracking-wide">ISPM Clash</p>
        </div>

        {/* LIENS DE NAVIGATION */}
        <nav className="flex flex-col items-center gap-5 text-sm laptop:text-lg mt-8">
          <NavLink
            onClick={toggle}
            to="/admin/page/creation"
            className={({ isActive }) =>
              `w-[85%] text-center py-2.5 rounded-md font-semibold transition-all duration-300 ${
                isActive
                  ? "bg-green-600 text-white text-xs shadow-lg shadow-green-500/40 scale-105"
                  : "text-gray-300 hover:text-green-400 text-xs hover:bg-green-900/40"
              }`
            }
          >
            ⚙️ Générer les matchs
          </NavLink>

          <NavLink
            onClick={toggle}
            to="/admin/page/resultats"
            className={({ isActive }) =>
              `w-[85%] text-center py-2.5 rounded-md font-semibold transition-all duration-300 ${
                isActive
                  ? "bg-green-600 text-white text-xs shadow-lg shadow-green-500/40 scale-105"
                  : "text-gray-300 text-xs hover:text-green-400 hover:bg-green-900/40"
              }`
            }
          >
            📊 Résultats
          </NavLink>

          <NavLink
            onClick={toggle}
            to="/admin/page/stats"
            className={({ isActive }) =>
              `w-[85%] text-center py-2.5 mb-[200px] rounded-md font-semibold transition-all duration-300 ${
                isActive
                  ? "bg-green-600 text-white text-xs shadow-lg shadow-green-500/40 scale-105"
                  : "text-gray-300 text-xs hover:text-green-400 hover:bg-green-900/40"
              }`
            }
          >
            🏆 Tournois
          </NavLink>
        </nav>

        {/* BAS DU MENU */}
        <div className="flex flex-col items-center pb-6">
          <button
            onClick={() => register("/admin/page/register")}
            className="w-[85%] text-center py-2 bg-gradient-to-r from-green-600 to-lime-500 
              hover:from-lime-400 hover:to-green-600 text-black font-bold rounded-md 
              shadow-[0_0_15px_rgba(0,255,100,0.4)] hover:shadow-[0_0_25px_rgba(0,255,120,0.6)]
              transition-all duration-300"
          >
            📝 S’inscrire
          </button>

          <p className="text-gray-500 text-xs mt-3 italic">© 2025 ISPM | Admin</p>
        </div>
      </div>
    </div>
  );
}
