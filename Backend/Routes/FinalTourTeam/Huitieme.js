import express from 'express'
import { connection } from '../../server.js'

export const routerPassedTeam = express.Router()
routerPassedTeam.put('/equipe-qualifie', (req, res) => {
    connection.query('SELECT tournoi_id FROM tournois_id', (err, tournoi_id) => {
        if (err) {
            console.log('AUCUN TOURNOI EN COURS')
        } else if (tournoi_id.length) {
            const q1 = `WITH equipe AS (SELECT id_equipe FROM interfoot.classement WHERE id_tournoi = ? ORDER BY points DESC, diff DESC, id_classement ASC LIMIT 16) UPDATE equipe_participante SET est_qualifie = TRUE WHERE equipe_id IN (SELECT id_equipe FROM equipe);`
            connection.query(q1, [tournoi_id[0].tournoi_id], (err) => {
                if (err) {
                    console.log(err)
                    return res.status(500).send('ERREUR SERVEUR: ' + err.message)
                } else {
                    return res.status(200).send('OK')
                }
            })
        }
    })
})
export const routerGetHuitiemeTeam = express.Router()
routerGetHuitiemeTeam.get('/huitiemeTeam', (req, res) => {
    connection.query('SELECT tournoi_id FROM tournois_id', (err, tournoi_id) => {
        if (err) {
            return res.status(500).send('Erreur serveur')
        } else if (tournoi_id.length) {
            const q = `SELECT e.nom_equipe FROM equipes e JOIN equipe_participante ep ON e.id_equipe = ep.equipe_id WHERE ep.est_qualifie = TRUE AND ep.tournoi_id = ?;`
            connection.query(q, [tournoi_id[0].tournoi_id], (err, huitiemeTeam) => {
                if (err) {
                    return res.status(500).send('Erreur bases de données')
                } else {
                    const queryPerdant = `SELECT e.nom_equipe, m.scrore_equipe1 as score1, m.scrore_equipe2 as score2 FROM equipes e JOIN equipe_participante ep ON e.id_equipe = ep.equipe_id JOIN matchs m ON e.id_equipe = m.perdant OR e.id_equipe = m.perdant_tab WHERE ep.est_qualifie = TRUE AND m.tournoi_id = ?;`
                    connection.query(queryPerdant, [tournoi_id[0].tournoi_id], (err, perdantTeam) => {
                        if (err) {
                            return res.status(500).send('Erreur bases de données')
                        } else {
                            return res.status(200).send({ huitiemeTeam, perdantTeam })
                        }
                    })
                }
            })
        }
    })
})
// Générer automatiquement les huitièmes
export const routerMatchHuitieme = express.Router()
routerMatchHuitieme.post('/matchHuitieme', (req, res) => {
    connection.query('SELECT tournoi_id FROM tournois_id', (err, tournoi_id) => {
        if (err || !tournoi_id.length) {
            console.log('AUCUN TOURNOI EN COURS')
            return res.status(404).send('Aucun tournoi en cours')
        }
        // Selectionner les équipes qualifiées
        const teamHuitiemeQuery = `
            SELECT equipe_id FROM interfoot.equipe_participante 
            WHERE est_qualifie = TRUE AND tournoi_id = ? ORDER BY id ASC;
        `
        connection.query(teamHuitiemeQuery, [tournoi_id[0].tournoi_id], (err, equipe_id) => {
            if (err) {
                return res.status(500).send('Erreur lors de la sélection des équipes qualifiées')
            }
            // Insertion des matchs dans la BD(sans date)
            const matchHuitiemeQuery = `
                INSERT INTO matchs (id_equipe1, id_equipe2, tournoi_id, phases) 
                VALUE (?)
            `
            const insertPromises = []
            for (let i = 0; i < equipe_id.length / 2; i++) {
                const value = [
                    equipe_id[i].equipe_id,
                    equipe_id[(equipe_id.length - 1) - i].equipe_id,
                    tournoi_id[0].tournoi_id,
                    'huitieme'
                ]
                insertPromises.push(new Promise((resolve, reject) => {
                    connection.query(matchHuitiemeQuery, [value], (err) => {
                        if (err) reject(err)
                        else resolve()
                    })
                }))
            }
            Promise.all(insertPromises)
                .then(() => res.status(200).send('Matchs générés avec succès'))
                .catch(err => res.status(500).send(`Erreur dans la base de données : ${err.message}`))
        })
    })
})


export const routerGetMatchHuitieme = express.Router()
routerGetMatchHuitieme.get('/getMatchHuitieme', (req, res) => {
    connection.query('SELECT tournoi_id FROM tournois_id', (err, tournoi_id) => {
        if (err) {
            return res.status(500).send('Erreur serveur')
        } else if (tournoi_id.length) {
            const q = `SELECT e1.nom_equipe as equipe1, e2.nom_equipe as equipe2, m.id_match FROM matchs m JOIN equipes e1 ON m.id_equipe1 = e1.id_equipe JOIN equipes e2 ON m.id_equipe2 = e2.id_equipe WHERE phases = 'huitieme' AND date_match IS NULL AND tournoi_id = ?;`
            connection.query(q, [tournoi_id[0].tournoi_id], (err, result) => {
                if (err) {
                    return res.status(500).send('Erreur serveur')
                }else{
                    return res.status(200).send(result)
                }
            })
        }
    })
})

export const routerHuitiemeDateMatch = express.Router()
routerHuitiemeDateMatch.put('/huitiemeDateMatch/:id', (req, res) => {
    const { id } = req.params
    const { date } = req.body
    console.log(id, date)
    const q1 = `UPDATE matchs SET date_match = ? WHERE id_match = ? AND date_match IS NULL;`
    connection.query(q1, [date, id], (err) => {
        if (err) {
            return res.status(500).send({ error: 'Database error' })
        } else {
            return res.status(200).send('Match affiché')
        }
    })

})

export const routerCanPassToQuart = express.Router()
routerCanPassToQuart.get('/peutPasserAuQuart', (req, res) => {
    connection.query('SELECT tournoi_id FROM tournois_id', (err, tournoi_id) => {
        if (err) {
            return res.status(500).send('Erreur serveur')
        } else if (!tournoi_id.length) {
            return res.status(404).send('Pas de tournois en cours')
        }
        const q1 = 'SELECT * FROM matchs WHERE status = \'A venir\' AND phases = \'huitieme\' AND tournoi_id = ?;'
        connection.query(q1, [tournoi_id[0].tournoi_id], (err, result) => {
            if (err) {
                console.log(err)
                return res.status(500).json({ error: 'Database error' })
            } else {
                return res.status(200).send(result)
            }
        })
    })
})

export const routerIsMatchHuitieme = express.Router()
routerIsMatchHuitieme.get('/IsMatchHuitieme', (req, res) => {
    connection.query('SELECT tournoi_id FROM tournois_id', (err, tournoi_id) => {
        if (err) {
            return res.status(500).send('Erreur serveur')
        } else if (!tournoi_id.length) {
            return res.status(404).send('Pas de tournois en cours')
        }
        const q1 = 'SELECT * FROM matchs WHERE phases = \'huitieme\' AND tournoi_id = ?;'
        connection.query(q1, [tournoi_id[0].tournoi_id], (err, result) => {
            if (err) {
                console.log(err)
                return res.status(500).json({ error: 'Database error' })
            } else {
                return res.status(200).send(result)
            }
        })
    })
})