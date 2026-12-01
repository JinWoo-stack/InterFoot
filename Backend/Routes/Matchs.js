import express from 'express'
import { connection } from "../server.js"

export const routerAddMatch = express.Router()
routerAddMatch.post('/addMatch', (req, res) => {
    const { equipe1, equipe2, date } = req.body
    console.log(equipe1, equipe2, date)
    const q1 = `SELECT id_equipe FROM equipes WHERE nom_equipe = ?`
    connection.query(q1, [equipe1], (err, result1) => {

        if (err) {
            return res.json(err)
        }
        const q2 = `SELECT id_equipe FROM equipes WHERE nom_equipe = ?`
        connection.query(q2, [equipe2], (err, result2) => {
            if (err) {
                return res.json(err)
            }
            const id_equipe1 = result1.map(equipe => {
                return [equipe.id_equipe]
            })
            const id_equipe2 = result2.map(equipe => {
                return [equipe.id_equipe]
            })
            connection.query('SELECT tournoi_id FROM tournois_id', (err, tournoi_id) => {
                if (err) {
                    console.log('AUCUN TOURNOI EN COURS')
                } else if (tournoi_id.length) {
                    const q = 'INSERT INTO matchs(id_equipe1, id_equipe2, date_match, tournoi_id) VALUES (?);'

                    const values = [id_equipe1, id_equipe2, date, tournoi_id[0].tournoi_id]
                    connection.query(q, [values], (err) => {
                        if (err) {
                            return res.status(500).send(err)
                        } else {
                            return res.status(200).send('Match créé')
                        }
                    })
                }
            })
        })

    })
})

export const routerMatchAdded = express.Router()
routerMatchAdded.get('/matchCree', (req, res) => {
    connection.query('SELECT tournoi_id FROM tournois_id', (err, tournoi_id) => {
        if (err) {
            console.log('AUCUN TOURNOI EN COUR')
        } else if (tournoi_id.length) {
            const q1 = 'SELECT m.phases, m.id_match, m.date_match, e.nom_equipe as equipe1, e1.nom_equipe as equipe2 FROM interfoot.matchs m JOIN equipes e ON m.id_equipe1 = e.id_equipe JOIN equipes e1 ON m.id_equipe2 = e1.id_equipe WHERE status = \'A venir\' AND date_match IS NOT NULL AND tournoi_id = ? ORDER BY date_match ASC LIMIT 1;'
            connection.query(q1, [tournoi_id[0]?.tournoi_id], (err, result) => {
                if (err) {
                    console.log(err)
                    return res.status(500).json({ error: 'Database error' })
                }
                res.send(result)
            })
        }
    })
})
export const routerCreatedMatch = express.Router()
routerCreatedMatch.get('/createdMatch', (req, res) => {
    connection.query('SELECT tournoi_id FROM tournois_id', (err, tournoi_id) => {
        if (err) {
            console.log('AUCUN TOURNOI EN COUR')
        } else if (tournoi_id.length) {
            const q1 = 'SELECT m.id_match, m.date_match, e.nom_equipe as equipe1, e1.nom_equipe as equipe2 FROM interfoot.matchs m JOIN equipes e ON m.id_equipe1 = e.id_equipe JOIN equipes e1 ON m.id_equipe2 = e1.id_equipe WHERE status = \'A venir\' AND date_match IS NOT NULL AND tournoi_id = ?;'
            connection.query(q1, [tournoi_id[0]?.tournoi_id], (err, result) => {
                if (err) {
                    console.log(err)
                    return res.status(500).json({ error: 'Database error' })
                }
                res.send(result)
            })
        }
    })
})

export const routerProgramMatch = express.Router()
routerProgramMatch.get('/programMatch', (req, res) => {
    connection.query('SELECT tournoi_id FROM tournois_id', (err, tournoi_id) => {
        if (err) {
            console.log('AUCUN TOURNOI EN COUR')
        } else if (tournoi_id.length) {
            const q1 = 'SELECT m.id_match, m.date_match, e.nom_equipe as equipe1, e1.nom_equipe as equipe2 FROM interfoot.matchs m JOIN equipes e ON m.id_equipe1 = e.id_equipe JOIN equipes e1 ON m.id_equipe2 = e1.id_equipe WHERE status = \'A venir\' AND date_match IS NOT NULL AND tournoi_id = ?;'
            connection.query(q1, [tournoi_id[0]?.tournoi_id], (err, result) => {
                if (err) {
                    console.log(err)
                    return res.status(500).json({ error: 'Database error' })
                }
                res.send(result)
            })
        }
    })
})

export const routerMatchFini = express.Router()
routerMatchFini.put('/matchHuitiemeTerminer', (req, res) => {
    let { matchId, scroreEquipe1, scroreEquipe2, scoreTabEquipe1, scoreTabEquipe2 } = req.body
    const q1 = `SELECT id_equipe1, id_equipe2 FROM matchs WHERE id_match = ?;`
    connection.query(q1, [matchId], (err, id_equipe) => {
        if (err) {
            console.log(err)
            return res.status(500).json({ error: 'Database error' })
        } else {
            if (!id_equipe || id_equipe.length === 0) {
                console.log(scroreEquipe1, matchId, id_equipe, scroreEquipe2)
                return res.status(404).json({ error: 'Match not found' })
            }

            console.log(scroreEquipe1)
            let gagnant = null
            let perdant = null
            let gagnant_tab = null
            let perdant_tab = null
            if (parseInt(scroreEquipe1) > parseInt(scroreEquipe2)) {
                gagnant = id_equipe[0].id_equipe1
                perdant = id_equipe[0].id_equipe2
                scoreTabEquipe1 = null
                scoreTabEquipe2 = null
                console.log('1')
            } else if (parseInt(scroreEquipe1) < parseInt(scroreEquipe2)) {
                gagnant = id_equipe[0].id_equipe2
                perdant = id_equipe[0].id_equipe1
                scoreTabEquipe1 = null
                scoreTabEquipe2 = null
                console.log('2')
            } else {
                if (parseInt(scoreTabEquipe1) > parseInt(scoreTabEquipe2)) {
                    gagnant_tab = id_equipe[0].id_equipe1
                    perdant_tab = id_equipe[0].id_equipe2
                    console.log('nul')
                } else {
                    gagnant_tab = id_equipe[0].id_equipe2
                    perdant_tab = id_equipe[0].id_equipe1
                }
            }
            //Requete pour mettre à jour les scores dans la BD
            const q2 = `UPDATE matchs SET scrore_equipe1 = ?, scrore_equipe2 = ?, status = ?, gagnant = ?,
             perdant = ?, score_tab1 = ?, score_tab2 = ?, gagnant_tab = ?, perdant_tab = ? WHERE id_match = ?;`
            connection.query(q2, [parseInt(scroreEquipe1), parseInt(scroreEquipe2), 'terminé', gagnant,
                perdant, scoreTabEquipe1, scoreTabEquipe2, gagnant_tab, perdant_tab, matchId], (err, result) => {
                    if (err) {
                        console.log(err)
                        return res.status(500).json({ error: 'Database update error' })
                    }
                    return res.status(200).json('OK!')
                })
        }
    })
})

//Les matchs generés pour le classement general
export const routerGetMatchsClassement = express.Router()
routerGetMatchsClassement.get('/getMatchsClassement', (req, res) => {
    connection.query('SELECT tournoi_id FROM tournois_id', (err, tournoi_id) => {
        if (err) {
            console.log('AUCUN TOURNOI EN COUR')
        } else {
            const query = `SELECT e1.nom_equipe as equipe1, e2.nom_equipe as equipe2, m.id_match FROM matchs m JOIN equipes e1 ON m.id_equipe1 = e1.id_equipe JOIN equipes e2 ON m.id_equipe2 = e2.id_equipe WHERE phases = 'classement' AND date_match IS NULL AND tournoi_id = ?;`
            connection.query(query, [tournoi_id[0]?.tournoi_id], (err, rankingTeam) => {
                if(err) return res.send('Erreur lors de la récupération des équipes')
                res.status(200).send(rankingTeam)
            })
        }
    })
})





