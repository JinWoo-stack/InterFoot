import express from 'express'
import { connection } from '../../server.js'

export const routerMatchQuart = express.Router()
routerMatchQuart.post('/matchQuart', (req, res) => {
    connection.query('SELECT tournoi_id FROM tournois_id', (err, tournoi_id) => { 
        if(err){
            console.log('AUCUN TOURNOI EN COURS')
        } else if(tournoi_id.length){
            const getGagnantHuitieme = `SELECT COALESCE(gagnant, gagnant_tab) as gagnant FROM matchs WHERE phases = 'huitieme' AND tournoi_id = ?;`
            connection.query(getGagnantHuitieme, [tournoi_id[0].tournoi_id], (err, gagnant) => {
                if(err){
                    return res.status(500).send('Erreur base de donnée')
                } else {
                    let quartTeam = []
                    for(let i = 0; i < gagnant.length; i++){
                        quartTeam.push(gagnant[i].gagnant)
                    }
                    const insertMatchQuart = `INSERT INTO matchs(id_equipe1, id_equipe2, tournoi_id, phases) VALUES (?);`
                    const insertPromise = []
                    for(let i = 0; quartTeam.length > i; i += 2){
                        const value = [
                            quartTeam[i],
                            quartTeam[i + 1], 
                            tournoi_id[0].tournoi_id,  
                            'quart'
                        ]
                        insertPromise.push(new Promise((resolve, reject) => {
                            connection.query(insertMatchQuart, [value], (err) => {
                                if(err){
                                    reject(err)
                                } else {
                                    resolve()
                                }
                            })
                        }))
                    }
                    Promise.all(insertPromise)
                    .then(() => res.status(200).send('Matchs générés avec succès'))
                    .catch(err => res.status(500).send(`Erreur dans la base de données : ${err.message}`))
                }
            })
        }
})
})

export const routerGetMatchQuart = express.Router()
routerGetMatchQuart.get('/getMatchQuart', (req, res) => {
    connection.query('SELECT tournoi_id FROM tournois_id', (err, tournoi_id) => { 
        if(err){
            console.log('AUCUN TOURNOI EN COURS')
        } else if(tournoi_id.length){
            const q = `SELECT e1.nom_equipe as equipe1, e2.nom_equipe as equipe2, m.id_match FROM matchs m JOIN equipes e1 ON m.id_equipe1 = e1.id_equipe JOIN equipes e2 ON m.id_equipe2 = e2.id_equipe WHERE phases = 'quart' AND date_match IS NULL AND tournoi_id = ?;`
            connection.query(q, [tournoi_id[0].tournoi_id], (err, result) => {
                if(err){
                    console.log(err)
                }
                res.status(200).send(result) 
            })
        }
    })
})

export const routerCanPassToDemi = express.Router()
routerCanPassToDemi.get('/peutPasserAuDemi', (req, res) => {
    connection.query('SELECT tournoi_id FROM tournois_id', (err, tournoi_id) => {
        if(err){
            console.log('AUCUN TOURNOI EN COURS')
        } else if(tournoi_id.length == 0 || undefined){
            console.log('Erreur tournois_id')
        }
        const q1 = 'SELECT * FROM matchs WHERE status = \'A venir\' AND phases = \'quart\' AND tournoi_id = ?;'
        connection.query(q1,[tournoi_id[0].tournoi_id], (err, result) => {
            if(err) {
                console.log(err)
                return res.status(500).json({ error: 'Database error' })
            }else {
                return res.status(200).send(result)
            }
        })  
    })
})

export const routerQuartDateMatch = express.Router()
routerQuartDateMatch.put('/quartDateMatch/:id', (req, res) => {
    const { id } = req.params
    const { date } = req.body
    console.log(id, date)
    const q1 = `UPDATE matchs SET date_match = ? WHERE id_match = ? AND date_match IS NULL;`
    connection.query(q1, [date, id], (err) => {
        if(err){
            return res.status(500).send({error : 'Database error'})
        } else {
            return res.status(200).send('Match affiché')
        }
    })

})

export const routerGetQuartTeam = express.Router()
routerGetQuartTeam.get('/GetQuartTeam', (req, res) => {
    connection.query('SELECT tournoi_id FROM tournois_id', (err, tournoi_id) => { 
        if(err){
            console.log('AUCUN TOURNOI EN COURS')
        } else if(tournoi_id.length){
            const q = `SELECT e1.nom_equipe as equipe1, e2.nom_equipe as equipe2, m.id_match FROM matchs m JOIN equipes e1 ON m.id_equipe1 = e1.id_equipe JOIN equipes e2 ON m.id_equipe2 = e2.id_equipe WHERE phases = 'quart' AND tournoi_id = ?;`
            connection.query(q, [tournoi_id[0].tournoi_id], (err, result) => {
                if(err){
                    console.log(err)
                }
                res.status(200).send(result) 
            })
        }
    })
})























export const matchHuitieme1 = []
export const matchHuitieme2 = []