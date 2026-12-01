import { NavLink } from "react-router-dom";
import {
  HomeIcon,
  Bars3Icon,
  CalendarDaysIcon,
  ListBulletIcon,
  ClipboardDocumentListIcon,
  SunIcon,
  MoonIcon,
} from "@heroicons/react/20/solid";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SearchBar from "../ComponentsUsers/Autres/SearchBar";

export default function NavBar({ open, toggle, restRef }) {
  const [scrolled, setScrolled] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* NAVBAR DESKTOP */}
      <motion.div
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed w-full z-100 transition-all ${scrolled
            ? "bg-gradient-to-r from-gray-900 via-black to-gray-900 shadow-lg"
            : "bg-transparent shadow-lg"
          }`}
      >
        <div className="flex justify-between items-center px-3 md:px-10 py-3 text-white">
          {/*LOGO*/}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col justify-center items-center gap-1"
          >
            <motion.img
              whileHover={{ rotate: 360, scale: 1.1 }}
              transition={{ duration: 1 }}
              className="w-[70px] h-[70px] rounded-full shadow-xl"
              src="IspmClash.png"
              alt="Logo ISPM Clash"
            />
            <p className="font-semibold text-center italic bg-gradient-to-r from-orange-400 via-orange-300 to-orange-500 text-transparent bg-clip-text text-xs">
              Le terrain, seul juge des rivalités!
            </p>
          </motion.div>

          {/* -------- NAVIGATION -------- */}
          <motion.nav
            className="hidden lg:flex gap-8 text-sm font-medium"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            {[
              { name: "Accueil", path: "/" },
              { name: "Phases", path: "/phases" },
              { name: "Résultats", path: "/resultats" },
              { name: "Calendrier", path: "/calendrier" },
              { name: "Tirage", path: "/tirage" },
            ].map((link, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <NavLink
                  to={link.path}
                  className="relative px-3 py-2 hover:text-lime-400 transition duration-300 after:content-[''] after:absolute after:w-0 after:h-[2px] after:bg-lime-400 after:left-0 after:bottom-0 after:transition-all after:duration-300 hover:after:w-full"
                >
                  {link.name}
                </NavLink>
              </motion.div>
            ))}
          </motion.nav>



          {/* -------- RIGHT SIDE (SEARCH + DARK MODE + MOBILE BTN) -------- */}
          <div className="lg:flex lg:flex-row lg:gap-4">
            {/* Menu Mobile */}
            <div className="w-full text-right mb-5">
              <motion.button
                whileTap={{ scale: 0.9 }}
                className="lg:hidden text-white p-2 rounded-lg hover:bg-gray-700 transition"
                onClick={toggle}
              >
                <Bars3Icon className="w-7 h-7" />
              </motion.button>
            </div>
            {/* SearchBar */}
            <div className="flex ">
              <SearchBar />
            </div>

            {/* Dark / Light mode */}
            {/* {<motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-full bg-gray-700  hover:bg-gray-600 transition"
            >
              {darkMode ? (
                <SunIcon className="w-5 h-5 text-yellow-400" />
              ) : (
                <MoonIcon className="w-5 h-5 text-gray-300" />
              )}
            </motion.button>} */}


          </div>
        </div>
      </motion.div>

      {/* -------- NAV MOBILE -------- */}
      <AnimatePresence>
        {open && (
          <motion.div
            ref={restRef}
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="fixed top-0 left-0 h-full w-[240px] bg-gradient-to-b from-gray-900 to-black text-white shadow-xl z-50"
          >
            <div className="flex flex-col p-6 gap-6">
              {/* Logo Mobile */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="flex flex-col justify-center items-center gap-1"
              >
                <img
                  className="w-[100px] h-[80px] rounded-full shadow-lg border border-orange-400"
                  src="IspmClash.png"
                  alt="Logo footsucré"
                />
                <p className="font-semibold italic bg-gradient-to-r from-orange-400 via-orange-300 to-orange-500 text-transparent bg-clip-text text-xs">
                  Le terrain, seul juge des rivalités !
                </p>
              </motion.div>

              {/* Liens */}
              <motion.nav
                className="flex flex-col gap-4 mt-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                <NavLink
                  onClick={toggle}
                  to="/"
                  className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-500 hover:text-black transition"
                >
                  <HomeIcon className="w-5 h-5" /> Accueil
                </NavLink>
                <NavLink
                  onClick={toggle}
                  to="/phases"
                  className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-500 hover:text-black transition"
                >
                  <ListBulletIcon className="w-5 h-5" /> Phases
                </NavLink>
                <NavLink
                  onClick={toggle}
                  to="/resultats"
                  className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-500 hover:text-black transition"
                >
                  <ClipboardDocumentListIcon className="w-5 h-5" /> Résultats
                </NavLink>
                <NavLink
                  onClick={toggle}
                  to="/calendrier"
                  className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-500 hover:text-black transition"
                >
                  <CalendarDaysIcon className="w-5 h-5" /> Calendrier
                </NavLink>
                <NavLink
                  onClick={toggle}
                  to="/tirage"
                  className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-500 hover:text-black transition"
                >
                  <img src="tirage.png" alt="tirage" className="w-5 h-5 rounded-full bg-white" /> Tirage
                </NavLink>
              </motion.nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
