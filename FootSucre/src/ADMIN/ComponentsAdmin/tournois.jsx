import axios from "axios";
import { useEffect, useState } from "react";
import { CalendarDaysIcon, FlagIcon, ShieldCheckIcon } from "@heroicons/react/24/outline";

export default function ManageTournament() {
  const [date, setDate] = useState({ debut: "" });
  const [levelTab, setLevelTab] = useState([]);
  const [tournoiEnCour, setTournoiEnCour] = useState([]);

  const handleChangeDate = (e) => {
    setDate((prev) => ({ ...prev, [e.target.id]: e.target.value }));
  };

  const handleClickTournoi = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/tournois", date);
      alert("✅ Tournoi créé avec succès !");
    } catch (error) {
      console.log(error);
    }
  };

  const handleChange = (e) => {
    const { id, checked } = e.target;
    if (checked) setLevelTab((prev) => [...prev, parseInt(id)]);
    else setLevelTab((prev) => prev.filter((lvl) => lvl !== parseInt(id)));
  };

  const handleClick = (e) => {
    e.preventDefault();
    try {
      axios.post("http://localhost:5000/selectLevel", { niveau: levelTab });
      axios.post("http://localhost:5000/equipeParticipante", { level: levelTab }).then(res => alert(res.data));
    } catch (error) {
      console.log(error.message);
    }
  };

  useEffect(() => {
    try {
      axios.get("http://localhost:5000/getTournois").then((res) => setTournoiEnCour(res.data));
    } catch (error) {
      console.log(error);
    }
  }, []);

  const tournoiBegin = (e) => {
    e.preventDefault();
    try {
      //await axios.post("http://localhost:5000/classement", {}).then(res => alert(res.data));
      alert('Le tournoi commence!')
      location.reload()
      setDate({ debut: "" });
      setLevelTab([]);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="w-full relative p-6 bg-gradient-to-br from-[#04150a] via-[#082518] to-[#020f09] text-white min-h-screen flex flex-col items-center">
      <h1 className="text-3xl font-extrabold text-cyan-400 mb-10 tracking-wide uppercase text-center">
        Gestion du Tournoi
      </h1>

      {/* --- SECTION CREATION TOURNOI --- */}
      <form className="w-full max-w-lg bg-gradient-to-br from-[#04150a] via-[#082518] to-[#020f09] shadow-lg rounded-2xl px-6 py-8 mb-10 border border-gray-700 backdrop-blur-md transition-all hover:scale-[1.02]">
        <div className="flex items-center justify-center gap-2 mb-4">
          <FlagIcon className="w-6 h-6 text-orange-400" />
          <h2 className="text-xl font-semibold text-orange-300">Créer un nouveau tournoi</h2>
        </div>

        <label htmlFor="debut" className="block mb-3 text-gray-300">
          <CalendarDaysIcon className="inline w-5 h-5 mr-2 text-cyan-300" />
          Date de début :
        </label>
        <input
          className="bg-gray-700 text-white px-3 py-2 w-full rounded-md outline-none focus:ring-2 focus:ring-cyan-500 transition"
          type="date"
          id="debut"
          onChange={handleChangeDate}
          value={date.debut}
        />

        <button
          onClick={handleClickTournoi}
          className="mt-5 bg-orange-500 hover:bg-orange-600 text-white font-bold py-2 px-4 rounded-md w-full transition"
        >
          Créer le tournoi
        </button>
      </form>

      {/* --- SECTION SELECTION NIVEAUX --- */}
      <div className="w-full max-w-lg bg-gradient-to-br from-[#04150a] via-[#082518] to-[#020f09] shadow-lg rounded-2xl px-6 py-8 mb-10 border border-gray-700 backdrop-blur-md transition-all hover:scale-[1.02]">
        <div className="flex items-center justify-center gap-2 mb-4">
          <ShieldCheckIcon className="w-6 h-6 text-cyan-400" />
          <h2 className="text-xl font-semibold text-cyan-300">Sélectionner les niveaux participants</h2>
        </div>

        <div className="grid grid-cols-2 gap-2 text-left text-sm mb-4">
          {[1, 2, 3, 4, 5].map((lvl) => (
            <label key={lvl} className="flex items-center space-x-2">
              <input
                onChange={handleChange}
                type="checkbox"
                id={lvl}
                className="accent-cyan-500 w-4 h-4"
              />
              <span>{lvl}ᵉ année</span>
            </label>
          ))}
        </div>

        <button
          onClick={handleClick}
          className="bg-cyan-600 hover:bg-cyan-700 text-white font-semibold py-2 px-4 rounded-md w-full transition"
        >
          Terminer la sélection
        </button>
      </div>

      {/* --- BOUTON COMMENCER TOURNOI --- */}
      <button
        onClick={tournoiBegin}
        className="bg-gradient-to-r from-blue-700 to-cyan-600 hover:from-blue-800 hover:to-cyan-700 transition text-white text-lg font-bold py-3 px-6 rounded-xl shadow-lg"
      >
        🚀 Commencer le tournoi
      </button>

      {/* --- OVERLAY SI TOURNOI EN COURS --- */}
      {tournoiEnCour.length > 0 && (
        <div className="absolute top-0 left-0 bg-black/90 w-full h-full flex flex-col justify-center items-center text-red-500 font-bold text-3xl rounded-md">
          ⚠️ Un tournoi est déjà en cours !
          <p className="text-gray-300 text-lg mt-3">(Veuillez terminer celui-ci avant d’en créer un autre)</p>
        </div>
      )}
    </div>
  );
}
