import express from 'express'
import { connection } from '../../server.js'

export const routerMatchFinale = express.Router()
routerMatchFinale.post('/matchFinale', (req, res) => {
    connection.query('SELECT tournoi_id FROM tournois_id', (err, tournoi_id) => {
        if (err) {
            console.log('AUCUN TOURNOI EN COURS')
        } else if (tournoi_id.length) {
            const getGagnantDemi = `SELECT COALESCE(gagnant, gagnant_tab) as gagnant FROM matchs WHERE phases = 'demi' AND tournoi_id = ?;`
            connection.query(getGagnantDemi, [tournoi_id[0].tournoi_id], (err, gagnant) => {
                if (err) {
                    return res.status(500).send('Erreur base de donnée')
                } else {
                    let finalTeam = []
                    for (let i = 0; i < gagnant.length; i++) {
                        finalTeam.push(gagnant[i].gagnant)
                    }
                    const insertMatchDemi = `INSERT INTO matchs(id_equipe1, id_equipe2, tournoi_id, phases) VALUES (?, ?, ?, ?);`
                    for (let i = 0; finalTeam.length > i; i += 2) {
                        connection.query(insertMatchDemi, [finalTeam[i], finalTeam[i + 1], tournoi_id[0].tournoi_id, 'finale'], (err, result) => {
                            if (err) {
                                console.log(err)
                                return res.status(500).send('Erreur de la base données')
                            } else {
                                return res.status(200).send({ message: 'success' })
                            }

                        })
                    }
                }
            })
        }
    })
})

export const routerGetMatchFinale = express.Router()
routerGetMatchFinale.get('/getMatchFinale', (req, res) => {
    connection.query('SELECT tournoi_id FROM tournois_id', (err, tournoi_id) => {
        if (err) {
            console.log('AUCUN TOURNOI EN COURS')
        } else if (tournoi_id.length) {
            const q = `SELECT e1.nom_equipe as equipe1, e2.nom_equipe as equipe2, m.id_match FROM matchs m JOIN equipes e1 ON m.id_equipe1 = e1.id_equipe JOIN equipes e2 ON m.id_equipe2 = e2.id_equipe WHERE phases = 'finale' AND date_match IS NULL AND tournoi_id = ?;`
            connection.query(q, [tournoi_id[0].tournoi_id], (err, result) => {
                if (err) {
                    console.log(err)
                }
                res.status(200).send(result)
            })
        }
    })
})



export const routerfinaleDateMatch = express.Router()
routerfinaleDateMatch.put('/finaleDateMatch/:id', (req, res) => {
    const { id } = req.params
    const { date } = req.body
    console.log(id, date)
    const q1 = `UPDATE matchs SET date_match = ? WHERE id_match = ? AND date_match IS NULL;`
    connection.query(q1, [date, id], (err) => {
        if (err) {
            return res.status(500).send({ error: 'Database error' })
        } else {
            return res.status(200).send({ success: true })
        }
    })

})
export const routerGetFinaleTeam = express.Router()
routerGetFinaleTeam.get('/getFinaleTeam', (req, res) => {
    connection.query('SELECT tournoi_id FROM tournois_id', (err, tournoi_id) => {
        if (err) {
            console.log('AUCUN TOURNOI EN COURS')
        } else if (tournoi_id.length) {
            const q = `SELECT e1.nom_equipe as equipe1, e2.nom_equipe as equipe2, m.id_match FROM matchs m JOIN equipes e1 ON m.id_equipe1 = e1.id_equipe JOIN equipes e2 ON m.id_equipe2 = e2.id_equipe WHERE phases = 'finale' AND tournoi_id = ?;`
            connection.query(q, [tournoi_id[0].tournoi_id], (err, result) => {
                if (err) {
                    console.log(err)
                }
                res.status(200).send(result)
            })
        }
    })
})


export const routerGetChampions = express.Router()
routerGetChampions.get('/getChampion', (req, res) => {
    connection.query('SELECT tournoi_id FROM tournois_id', (err, tournoi_id) => {
        if (err) {
            console.log('AUCUN TOURNOI EN COURS')
        } else if (tournoi_id.length) {
            const q = `SELECT e.nom_equipe as champion FROM matchs m JOIN equipes e ON COALESCE(m.gagnant, m.gagnant_tab) = e.id_equipe WHERE phases = 'finale' AND tournoi_id = ?;`
            connection.query(q, [tournoi_id[0].tournoi_id], (err, champion) => {
                if (err) {
                    return res.status(500).send('Erreur serveur')
                } else {
                    return res.status(200).send(champion)
                }
            })
        }
    })
})

export const routerFinaleTerminer = express.Router()
routerFinaleTerminer.get('/finaleTerminer', (req, res) => {
    connection.query('SELECT tournoi_id FROM tournois_id', (err, tournoi_id) => {
        if (err) {
            console.log('AUCUN TOURNOI EN COURS')
        } else if (tournoi_id.length) {
            const q = `SELECT * FROM matchs WHERE phases = 'finale' AND status = 'terminé' AND tournoi_id = ?;`
            connection.query(q, [tournoi_id[0].tournoi_id], (err, finaleTerminer) => {
                if (err) {
                    res.status(500).send('Erreur serveur')
                } else {
                    if(finaleTerminer.length > 0){
                        res.status(200).send('Terminé')
                    } else {
                        res.status(403).send('La finale n\'est pas encore terminée')
                    }
                }
            })
        }
    })
})
















