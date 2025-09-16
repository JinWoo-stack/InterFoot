import express from 'express'
import mysql2 from 'mysql2'
import { connection } from '../server.js'

export const routerTournois = express.Router()
routerTournois.post('/tournois', (req, res) => {
    const q = `INSERT INTO tournois (date_debut) VALUES (?);`
    const date = [req.body.debut]
    connection.query(q, [date], (err, result) => {
        if (err) {
            console.log(err)
        }
        const tournoi_id = result.insertId
        const q2 = 'INSERT INTO tournois_id (tournoi_id) VALUES (?);'
        connection.query(q2, [tournoi_id], (err, r) => {
            if (err) {
                console.log(err)
            } else {
                res.status(200).send('Tournois créer')
            }
        })
    })
})
export const routerNiveauSelect = express.Router()
routerNiveauSelect.post('/SelectLevel', (req, res) => {
    const { niveau } = req.body
    connection.query('SELECT tournoi_id FROM tournois_id;', (err, result) => {
        if (err) {
            console.log(err)
        }
        niveau.map((value) => {
            const q = `INSERT INTO niveau_select (niveau, tournoi_id) VALUES (?);`
            if (result.length != 0) {
                connection.query(q, [[value, result[0].tournoi_id]], (err, result) => {
                    if (err) {
                        return console.log(err)
                    } else {
                        res.status(200).send('Niveau selectioné')
                    }
                })
            }
        });
    })
})
export const routerTournoiEnd = express.Router()
routerTournoiEnd.delete('/tournoiEnd', (req, res) => {
    connection.query('SELECT tournoi_id FROM tournois_id;', (err, result) => {
        if (err) {
            console.log(err)
        } else if (result.length == 0 || undefined) {
            console.log('Erreur')
        }
        const q = 'DELETE FROM tournois_id'
        connection.query(q, (err) => {
            if (err) {
                console.log(err)
            }
            const q2 = 'UPDATE tournois SET status = "terminé" WHERE tournoi_id = ?;'
            connection.query(q2, [result[0].tournoi_id], (err2) => {
                if (err) {
                    return console.log(err2)
                }
            })
        })
    })
})

export const routerPhaseTournois = express.Router()
routerPhaseTournois.get('/getPhaseTournois', (req, res) => {
    connection.query(`SELECT phases FROM tournois WHERE status = 'en cours'`, (err, result) => {
        if (err) {
            console.log(err)
        }
        if (!result.length) {
            return res.send('classement')
        } else {
            return res.status(200).send(result[0].phases)
        }
    })
})

export const routerTournoiEncoursExist = express.Router()
routerTournoiEncoursExist.get('/getTournoiEnCours', (req, res) => {
    connection.query(`SELECT * FROM tournois WHERE status = 'en cours'`, (err, result) => {
        if (err) {
            console.log(err)
        }
        if (result.length > 0) {
            return res.status(200).send('ok')
        } else {
            return res.status(200).send('Aucun tournoi en cours!')
        }
    })
})

export const routerSaveChampion = express.Router()
routerSaveChampion.put('/saveChampion', (req, res) => {
    console.log('id')
    connection.query('SELECT tournoi_id FROM tournois_id;', (err, tournoi_id) => {
        if (err) {
            console.log(err)
        }
        const query = `UPDATE tournois SET champion = (SELECT COALESCE(gagnant, gagnant_tab) as gagnant FROM matchs WHERE phases = 'finale' AND tournoi_id = ?) WHERE tournoi_id = ?;`
        connection.query(query, [tournoi_id[0].tournoi_id, tournoi_id[0].tournoi_id], (err) => {
            if (err) {
                return res.status(500).send('Erreur dans la base de données')
            } else {
                return res.status(200).send('Champion enregistré!')
            }
        })
    })
})













