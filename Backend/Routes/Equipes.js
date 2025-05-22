import express from 'express'
import { connection } from '../server.js'

export const routerEquipe = express.Router()

routerEquipe.get('/equipes', (req, res) => {
    connection.query('SELECT tournoi_id FROM tournois_id;', (err, result) => {
        if(err){
            return res.status(500).send('Erreur Serveur')
        }else if(result.length){
            const q = 'SELECT e.nom_equipe FROM interfoot.equipe_participante ep JOIN equipes e ON e.id_equipe = ep.equipe_id JOIN classement c ON c.id_equipe = e.id_equipe WHERE tournoi_id = ? AND match_joue = (SELECT MIN(match_joue) from classement WHERE match_joue BETWEEN 0 AND 4);'
            connection.query(q,[result[0].tournoi_id], (err, result) => {
                if(err){
                return console.log(err)
                } 
                res.send(result)
            })
        }
    })
})

