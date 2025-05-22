import express from 'express'
import { connection } from '../server.js'

export const routerResult = express.Router()
routerResult.get('/results', (req, res) => {
    connection.query('SELECT tournoi_id FROM tournois_id;', (err, result) => {
        if(err){
            console.log(err)   
        }
        const queryResult = `SELECT m.id_match, m.date_match, e1.nom_equipe as equipe1, m.scrore_equipe1 as score1, e2.nom_equipe as equipe2, m.scrore_equipe2 as score2 FROM  matchs m JOIN equipes e1 ON e1.id_equipe = m.id_equipe1 JOIN equipes e2 ON e2.id_equipe = m.id_equipe2 WHERE m.status = 'terminé' AND m.tournoi_id = ?`
        if(result.length){
            connection.query(queryResult,[result[0].tournoi_id], (err, resultMatchs) => {
                if(err) { 
                    console.log(err)
                    return res.status(500).send('Erreur dans matchs')
                } else {
                    const queryButeur = `SELECT match_id, nom_joueur, minute, equipe FROM buts WHERE tournoi_id = ?;`
                    connection.query(queryButeur, [result[0].tournoi_id], (err, buteur) => {
                        if(err) { 
                            console.log(err)
                            return res.status(500).send('Erreur dans matchs')
                        } 
                        const resultats = resultMatchs.map(match => {
                            const but = buteur.filter(b => b.match_id === match.id_match)
                            return {...match, buteur : but}
                        })
                        res.status(200).send(resultats) 
                    })
                }
            })
        }
    })
})