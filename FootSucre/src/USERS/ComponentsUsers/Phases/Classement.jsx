import axios from "axios"
import { useEffect, useState } from "react"

export default function Classement(){

    console.log('first')
    const [rankStats, setRankStat] = useState([])   
    const [page, setPage] = useState(1)
    const [loading, setLoading] = useState(false)
    const fetchData = async (page) => { 
        setLoading(true)
        try {
            await axios.get(`http://localhost:5000/getClassement?page=${page}`)
                .then(res => res.data)
                .then(data => setRankStat(prevData => [...prevData, ...data]))
        } catch (error) {
            console.log(error)
        } finally {   
            setLoading(false)
        } 
    }
    
    useEffect(() => {
        fetchData(page)  
    }, [page]) 
    const loadMore = (e) => {
        e.preventDefault()
        setPage(p => p + 1)
    }

    
    return <>
        <div className="min-h-screen my-4 max-w-[870px] overflow-x-auto bg-black ml-[10px] autoMarge:mx-auto rounded">
            <div className="pb-5 min-w-[770px]"> 
            <h1 className="font-bold text-center py-[20px] bg-red-800 overflow-x-auto mb-4 text-lg">CLASSEMENTS GENERALS</h1>
            <table className="mx-auto overflow-x-auto ">
                {rankStats.length > 0 ?  
                <>
                    <Entete /> 
                        { rankStats.map((stat, i) => (
                            <StatEquip key={i} rang={i + 1} equip={stat.nom_equipe} played={stat.match_joue} win={stat.gagne} lose={stat.defaite} draw={stat.draw} goalFor={stat.but_pour} goalContre={stat.but_contre} goalAverage={stat.diff} Point={stat.points}/>
                        )) }
                        {loading && <div className="ml-5 text-gray-500">Chargement...</div>}
                    
                    <button onClick={loadMore}>Voir plus</button>
                </> : 
                <div>
                    <p className="w-1/2 mx-auto text-xl font-semibold font-sans">Pas encore de tournois en cours pour le moment. Nous vous suggerons de revenir plus tard</p>
                </div>}
            </table>
            </div>
        </div>
    </>

}

export function StatEquip({rang,equip,played,win,lose,draw,goalFor,goalContre,goalAverage,Point}){
    
    /*const goalAverage = goalFor - goalContre
    const Point = (win * 3) + draw */


    return (
        <tbody>
            <tr className='flex my-1 text-sm laptop:text-[16px] px-2'>
                    <td className="mr-2 bg-slate-800 min-w-8 rounded-[50%] flex items-center justify-center"><p className=" text-green-600">{rang}</p></td>
                    <td className="min-w-[100px] w-[150px] laptop:w-[300px] bg-slate-800 py-[5px] pl-3 font-semibold">{equip}</td>
                    <td className="min-w-14 text-center text-gray-400 font-semibold  bg-slate-800 py-[5px] ">{played}</td>
                    <td className="min-w-14 text-center text-gray-400 font-semibold  bg-slate-800 py-[5px]">{win}</td>
                    <td className="min-w-14 text-center text-gray-400 font-semibold  bg-slate-800 py-[5px]">{lose}</td>
                    <td className="min-w-14 text-center text-gray-400 font-semibold  bg-slate-800 py-[5px]">{draw}</td>
                    <td className="min-w-14 text-center text-gray-400 font-semibold  bg-slate-800 py-[5px]">{goalFor}</td>
                    <td className="min-w-14 text-center text-gray-400 font-semibold  bg-slate-800 py-[5px]">{goalContre}</td>
                    <td className="min-w-14 text-center text-gray-400 font-semibold  bg-slate-800 py-[5px]">{goalAverage}</td>
                    <td className="min-w-14 text-center text-gray-400 font-semibold  bg-slate-800 py-[5px]">{Point}</td>
            </tr> 
        </tbody>
    )

}
export function Entete() {
    return (
    <thead className="flex text-sm laptop:text-[16px] px-2">
        <th className="min-w-14 text-center font-bold ml-[-15px]">#</th>
        <th className="min-w-[100px] w-[150px] laptop:w-[300px] pl-2 text-left font-bold">Equipe</th>
        <th className="min-w-14 text-center font-bold">MJ</th>
        <th className="min-w-14 text-center font-bold">G</th>
        <th className="min-w-14 text-center font-bold">D</th>
        <th className="min-w-14 text-center font-bold">N</th>
        <th className="min-w-14 text-center font-bold">BP</th>
        <th className="min-w-14 text-center font-bold">BC</th>
        <th className="min-w-14 text-center font-bold">Diff.</th>
        <th className="min-w-14 text-center font-bold">PTS</th>
    </thead>
    )
}
