import axios from "axios"
import { useEffect, useState } from "react"
import Footer from "./Autres/Footer"

export default function Calendrier(){

    const [match, setMatch] = useState([])
    useEffect(() => {
        axios.get('http://localhost:5000/programMatch')
        .then(res => setMatch(res.data)) 
    }, [])
    
    console.log(match)

    const [bestScorer, setBestScorer] = useState([])
    useEffect(() => {
        try {
            axios.get('http://localhost:5000/getMeilleurButeur')
                .then(res => setBestScorer(res.data))
        } catch (error) {
            console.log(error)
        }
    }, [])
    console.log(bestScorer)

    return (
        <>
        {match.length > 0 ? 
        <>
            <div className=" min-h-screen">
                <h1 className="mt-10 text-lg laptop:text-2xl underline text-blue-800 text-center font-bold font-sans">Trouvez ici les programmes des matchs à venir</h1>
                <table className="mt-10 w-full laptop:w-[70%] laptop:mx-auto">
                    <thead className=" bg-yellow-700">
                        <th className="py-[15px] font-bold text-center">Equipe A</th>
                        <th className="py-[15px] font-bold text-center">Date</th>
                        <th className="py-[15px] font-bold text-center">Equipe B</th>
                    </thead>
                    <tbody>
                        {match.map((v, i) => (
                            <Program key={i} equipe1={v.equipe1} equipe2={v.equipe2} dateMatch={v.date_match.split('T')[0]}/>
                        ))}
                    </tbody>
                </table> 
            </div>
            <Footer />
            </> :
            <>
                <div className="min-h-screen">
                    <p className="w-1/2 mx-auto text-xl font-semibold font-sans">Pas encore de match creé pour le moment. Nous vous suggerons de revenir plus tard</p>
                </div>
                <Footer />
            </>
            }
        </>
    )
}

export function Program({equipe1, equipe2, dateMatch}) {

    return (
        <tr className="bg-black">
            <td className='font-semibold text-center py-3'>{equipe1}</td>
            <td className="font-semibold text-center py-3">{dateMatch}</td>
            <td className='font-semibold text-center py-3'>{equipe2}</td>
        </tr>
    )

}