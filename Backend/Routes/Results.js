import express from 'express'
import { connection } from '../server.js'

export const routerResult = express.Router()
routerResult.get('/results', (req, res) => {
    connection.query('SELECT tournoi_id FROM tournois_id;', (err, result) => {
        if (err) {
            console.log(err)
        }
        const queryResult = `SELECT m.phases, m.id_match, m.date_match, e1.nom_equipe as equipe1, m.scrore_equipe1 as score1, e2.nom_equipe as equipe2, m.scrore_equipe2 as score2 FROM  matchs m JOIN equipes e1 ON e1.id_equipe = m.id_equipe1 JOIN equipes e2 ON e2.id_equipe = m.id_equipe2 WHERE m.status = 'terminé' AND m.tournoi_id = ?`
        if (result.length) { 
            connection.query(queryResult, [result[0].tournoi_id], (err, resultMatchs) => {
                if (err) {
                    console.log(err)
                    return res.status(500).send('Erreur serveur') 
                } else {
                    const queryButeur = `SELECT match_id, nom_joueur, minute, equipe FROM buts WHERE tournoi_id = ?;`
                    connection.query(queryButeur, [result[0].tournoi_id], (err, buteur) => {
                        if (err) {
                            console.log(err)
                            return res.status(500).send('Erreur serveur')
                        }
                        const resultats = resultMatchs.map(match => {
                            const but = buteur.filter(b => b.match_id === match.id_match)
                            return { ...match, buteur: but }
                        })
                        res.status(200).send(resultats)
                    })
                }
            })
        }
    })
})

export const routerFilterResult = express.Router()
routerFilterResult.get('/getFilterResult', (req, res) => {
    const { filtre } = req.query
    console.log(filtre)
    connection.query('SELECT tournoi_id FROM tournois_id', (err, tournoi_id) => {
        if (err) {
            res.status(500).send('AUCUN TOURNOI EN COURS OU ERREUR SERVEUR')
        } else if (tournoi_id.length) {
            if (!filtre || filtre === 'Tous') {
                const queryResult = `SELECT m.phases, m.id_match, m.date_match, e1.nom_equipe as equipe1, m.scrore_equipe1 as score1, e2.nom_equipe as equipe2, m.scrore_equipe2 as score2, m.score_tab1, m.score_tab2 FROM  matchs m JOIN equipes e1 ON e1.id_equipe = m.id_equipe1 JOIN equipes e2 ON e2.id_equipe = m.id_equipe2 WHERE m.status = 'terminé' AND m.tournoi_id = ?`
                connection.query(queryResult, [tournoi_id[0].tournoi_id], (err, resultMatchs) => {
                    if (err) {
                        console.log(err)
                        return res.status(500).send('Erreur serveur')
                    } else {
                        const queryButeur = `SELECT match_id, nom_joueur, minute, equipe FROM buts WHERE tournoi_id = ? ORDER BY minute;`
                        connection.query(queryButeur, [tournoi_id[0].tournoi_id], (err, buteur) => {
                            if (err) {
                                console.log(err)
                                return res.status(500).send('Erreur serveur')
                            }
                            const resultats = resultMatchs.map(match => {
                                const but = buteur.filter(b => b.match_id === match.id_match)
                                return { ...match, buteur: but }
                            })
                            res.status(200).send(resultats)
                        })
                    }
                })
            } else {
                const q = `SELECT m.phases, m.id_match, m.date_match, e1.nom_equipe as equipe1, m.scrore_equipe1 as score1, e2.nom_equipe as equipe2, m.scrore_equipe2 as score2, m.score_tab1, m.score_tab2 FROM  matchs m JOIN equipes e1 ON e1.id_equipe = m.id_equipe1 JOIN equipes e2 ON e2.id_equipe = m.id_equipe2 WHERE m.phases = ? AND m.status = 'terminé' AND m.tournoi_id = ?`
                connection.query(q, [filtre, tournoi_id[0].tournoi_id], (err, results) => {
                    if (err) {
                        console.log(err)
                        return res.status(500).send('Erreur serveur')
                    } else {
                        const queryButeur = `SELECT match_id, nom_joueur, minute, equipe FROM buts WHERE tournoi_id = ? ORDER BY minute;`
                        connection.query(queryButeur, [tournoi_id[0].tournoi_id], (err, buteur) => {
                            if (err) {
                                console.log(err)
                                return res.status(500).send('Erreur serveur')
                            }
                            const resultats = results.map(match => {
                                const but = buteur.filter(b => b.match_id === match.id_match)
                                return { ...match, buteur: but }
                            })
                            res.status(200).send(resultats)
                        })
                    }
                })
            }
        }
    })
})