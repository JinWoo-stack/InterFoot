import express from 'express'
import { connection } from '../../server.js'

export const routerBracketMatch = express.Router()
routerBracketMatch.get('/matchBracket', (req, res) => {
    connection.query('SELECT tournoi_id FROM tournois_id', (err, tournoi_id) => {
        if (err) {
            console.log('AUCUN TOURNOI EN COURS')
        } else if (tournoi_id.length) {
            const q = `SELECT e1.nom_equipe as equipe1, e2.nom_equipe as equipe2, m.id_match FROM matchs m JOIN equipes e1 ON m.id_equipe1 = e1.id_equipe JOIN equipes e2 ON m.id_equipe2 = e2.id_equipe WHERE phases = 'huitieme' AND tournoi_id = ?;`
            connection.query(q, [tournoi_id[0].tournoi_id], (err, huitieme) => {
                if (err) {
                    console.log(err)
                }
                const q = `SELECT e1.nom_equipe as equipe1, e2.nom_equipe as equipe2, m.id_match FROM matchs m JOIN equipes e1 ON m.id_equipe1 = e1.id_equipe JOIN equipes e2 ON m.id_equipe2 = e2.id_equipe WHERE phases = 'quart' AND tournoi_id = ?;`
                connection.query(q, [tournoi_id[0].tournoi_id], (err, quart) => {
                    if (err) {
                        console.log(err)
                    }
                    const q = `SELECT e1.nom_equipe as equipe1, e2.nom_equipe as equipe2, m.id_match FROM matchs m JOIN equipes e1 ON m.id_equipe1 = e1.id_equipe JOIN equipes e2 ON m.id_equipe2 = e2.id_equipe WHERE phases = 'demi' AND tournoi_id = ?;`
                    connection.query(q, [tournoi_id[0].tournoi_id], (err, demi) => {
                        if (err) {
                            console.log(err)
                        }
                        const q = `SELECT e1.nom_equipe as equipe1, e2.nom_equipe as equipe2, m.id_match FROM matchs m JOIN equipes e1 ON m.id_equipe1 = e1.id_equipe JOIN equipes e2 ON m.id_equipe2 = e2.id_equipe WHERE phases = 'finale' AND tournoi_id = ?;`
                        connection.query(q, [tournoi_id[0].tournoi_id], (err, finale) => {
                            if (err) {
                                console.log(err) 
                            }
                            res.status(200).send({ huitieme, quart, demi, finale })
                        })
                    })
                })
            })
        }
    })
})

export const routerScoreInBracket = express.Router()
routerScoreInBracket.get('/getScoreForBracket', (req, res) => {
    connection.query('SELECT tournoi_id FROM tournois_id', (err, tournoi_id) => {
        if (err) {
            console.log('AUCUN TOURNOI EN COURS')
        } else if (tournoi_id.length) {
            const q = `SELECT scrore_equipe1 as score1, scrore_equipe2 as score2, id_match, status, score_tab1, score_tab2 FROM matchs WHERE phases != 'classement' AND tournoi_id = ?`
            connection.query(q, [tournoi_id[0].tournoi_id], (err, scores) => {
                if (err) {
                    res.status(500).send('ERREUR DANS LA BASE DE DONNEES')
                } else {
                    res.status(200).send(scores)
                }
            })
        }
    })
})

export const routerGetGagnant = express.Router()
routerGetGagnant.get('/getGagnant', (req, res) => {
    connection.query('SELECT tournoi_id FROM tournois_id', (err, tournoi_id) => {
        if (err) {
            console.log('AUCUN TOURNOI EN COURS')
        } else if (tournoi_id.length) {
            const q = `SELECT e.nom_equipe FROM matchs m JOIN equipes e ON COALESCE(m.gagnant, m.gagnant_tab) = e.id_equipe WHERE phases = 'huitieme' AND tournoi_id = ?;`
            connection.query(q, [tournoi_id[0].tournoi_id], (err, huitieme) => {
                if (err) {
                    console.log(err)
                }
                const q = `SELECT e.nom_equipe FROM matchs m JOIN equipes e ON COALESCE(m.gagnant, m.gagnant_tab) = e.id_equipe WHERE phases = 'quart' AND tournoi_id = ?;`
                connection.query(q, [tournoi_id[0].tournoi_id], (err, quart) => {
                    if (err) {
                        console.log(err)
                    }
                    const q = `SELECT e.nom_equipe FROM matchs m JOIN equipes e ON COALESCE(m.gagnant, m.gagnant_tab) = e.id_equipe WHERE phases = 'demi' AND tournoi_id = ?;`
                    connection.query(q, [tournoi_id[0].tournoi_id], (err, demi) => {
                        if (err) {
                            console.log(err)
                        }
                        const q = `SELECT e.nom_equipe FROM matchs m JOIN equipes e ON COALESCE(m.gagnant, m.gagnant_tab) = e.id_equipe WHERE phases = 'finale' AND tournoi_id = ?;`
                        connection.query(q, [tournoi_id[0].tournoi_id], (err, finale) => {
                            if (err) {
                                console.log(err)
                            }
                            res.status(200).send({ huitieme, quart, demi, finale })
                        })
                    })
                })
            })
        }
    })
}) 