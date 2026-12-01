import express from 'express'
import { connection } from '../server.js'

export const routerBestRank = express.Router()
routerBestRank.get('/getBestClassement', (req, res) => {
    connection.query('SELECT tournoi_id FROM tournois_id', (err, tournoi_id) => { 
        if(err){
            console.log('AUCUN TOURNOI EN COURS')
        } else if(tournoi_id.length){
            const q = `SELECT e.nom_equipe, match_joue, gagne, defaite, draw, but_pour, but_contre, diff, points FROM interfoot.classement c JOIN equipes e ON e.id_equipe = c.id_equipe WHERE c.match_joue > 0 AND id_tournoi = ? AND points > 0 ORDER BY points DESC LIMIT 3;`
            connection.query(q, [tournoi_id[0].tournoi_id], (err, result) => {
                if(err){
                return res.status(500).send('AUCUN TOURNOI EN COURS')
                }
                res.status(200).send(result)
        })
    } 
    })
    
})