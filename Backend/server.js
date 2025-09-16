import 'dotenv/config'
import express from 'express'
import mysql2 from 'mysql2'
import cors from 'cors'
import { routerAdminSecure, routerLogin, routerRegister } from './Routes/LoginAdmin.js'
import { routerTournois, routerNiveauSelect, routerTournoiEnd, routerPhaseTournois, routerTournoiEncoursExist, routerSaveChampion } from './Routes/tournois.js'
import { routerRank, routerGetRank } from './Routes/CLassement.js'
import { routerAddMatch, routerCreatedMatch, routerMatchAdded, routerMatchFini, routerProgramMatch } from './Routes/Matchs.js'
import { getTournoisRouter, routerEquipeParticipante } from './Routes/Filieres.js'
import { routerButeurs, routerGetAllButeur, routerGetButeur, routerGetMeilleurButeur, routerScore } from './Routes/ScoreResult.js'
import { routerFilterResult, routerResult } from './Routes/Results.js'
import { routerBestRank } from './Routes/Home.js'
import { routerDaleteMatch } from './Routes/deleteCreatedMatch.js'
import { routerToEighth, routerToFinale, routerToHalf, routerToQuarter } from './Routes/Passage.js'
import { routerCanPassToQuart, routerGetHuitiemeTeam, routerGetMatchHuitieme, routerHuitiemeDateMatch, routerIsMatchHuitieme, routerMatchHuitieme, routerPassedTeam } from './Routes/FinalTourTeam/Huitieme.js'
import { routerCanPassToDemi, routerGetMatchQuart, routerGetQuartTeam, routerMatchQuart, routerQuartDateMatch } from './Routes/FinalTourTeam/Quart.js'
import { routerCanPassToFinal, routerDemiDateMatch, routerGetDemiTeam, routerGetMatchDemi, routerMatchDemi } from './Routes/FinalTourTeam/Demi.js'
import { routerfinaleDateMatch, routerFinaleTerminer, routerGetChampions, routerGetFinaleTeam, routerGetMatchFinale, routerMatchFinale } from './Routes/FinalTourTeam/Finale.js'
import { routerBracketMatch, routerGetGagnant, routerScoreInBracket } from './Routes/FinalTourTeam/Bracket.js'
import { routerChampions, routerGetTeamRank, routerSearch, routerSuggestSearch } from './Routes/Search/Search.js'
import { routerEquipe } from './Routes/Equipes.js'
import { routerChangeDate } from './Routes/FinalTourTeam/ChangeDate.js'

const app = express()      
app.use(express.json())  // Pour parser les données envoyées dans le  backend     
app.use(cors()) // Pour permettre la connexion entre le frontend et le backend

//Equipe :
app.use(routerEquipe)   
app.use(routerEquipeParticipante)

//Login admin :    
app.use(routerLogin)
app.use(routerRegister) 
app.use(routerAdminSecure) 
//Tounois : 
app.use(getTournoisRouter) 
app.use(routerPhaseTournois)   
app.use(routerTournois)
app.use(routerTournoiEnd)
app.use(routerTournoiEncoursExist)
app.use(routerSaveChampion)
//Classement :
app.use(routerRank)   
app.use(routerGetRank) 
app.use(routerBestRank)
//Matchs :   
app.use(routerAddMatch)   
app.use(routerMatchAdded)
app.use(routerDaleteMatch)
app.use(routerMatchFini)
app.use(routerCreatedMatch)
app.use(routerProgramMatch)
app.use(routerIsMatchHuitieme)
app.use(routerChangeDate)
//Selection des niveaux :   
app.use(routerNiveauSelect)  
//Resultats : 
app.use(routerScore)
app.use(routerResult)
app.use(routerFilterResult)
// Recherche d'equipe :
app.use(routerSearch)
app.use(routerSuggestSearch)
app.use(routerGetTeamRank)
app.use(routerChampions)
//Passage Au Tour Suivant :
app.use(routerToEighth)
app.use(routerToQuarter)
app.use(routerToHalf)
app.use(routerToFinale)
//Equipe Qualifiée Au Tour Suivant :
app.use(routerPassedTeam)
//Huitième :
app.use(routerGetHuitiemeTeam)
app.use(routerMatchHuitieme)
app.use(routerGetMatchHuitieme)
app.use(routerHuitiemeDateMatch)
app.use(routerCanPassToQuart)
//Quart :
app.use(routerMatchQuart)
app.use(routerGetQuartTeam)
app.use(routerGetMatchQuart)
app.use(routerQuartDateMatch)
app.use(routerCanPassToDemi)
//Demi :
app.use(routerMatchDemi)
app.use(routerGetMatchDemi)
app.use(routerCanPassToFinal)
app.use(routerDemiDateMatch)
app.use(routerGetDemiTeam)
//Bracket : 
app.use(routerBracketMatch)
app.use(routerScoreInBracket)
app.use(routerGetGagnant)
//Buteurs :
app.use(routerButeurs)
app.use(routerGetButeur)
app.use(routerGetMeilleurButeur)
app.use(routerGetAllButeur)
//Finale :
app.use(routerMatchFinale)
app.use(routerGetMatchFinale)
app.use(routerfinaleDateMatch)
app.use(routerGetFinaleTeam)
app.use(routerGetChampions)
app.use(routerFinaleTerminer)

export const connection = mysql2.createConnection({  
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
})

app.listen(5000, () => {
    console.log('Server listening on port 5000...')
})


/*app.use(routerGetTournoi)*/

