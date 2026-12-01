import express from 'express'
import { connection } from '../server.js'


export const routerRank = express.Router() 
routerRank.post('/classement', (req, res) => {
    connection.query('SELECT tournoi_id FROM tournois_id;', (err, result2) => {
    if(err){
        console.log(err)
    } else if(result2.length == 0 || undefined){
        console.log('Erreur tournois_id')
    }
    const q1 = 'SELECT equipe_id FROM equipe_participante WHERE tournoi_id = ?;'
    connection.query(q1,[result2[0].tournoi_id], (err, result) => {
        if(err){
            console.log(err)
        } else if(result.length == 0 || undefined){
            console.log('Erreur equipe_participante')
        }
        console.log(result2[0].tournoi_id)
        result.map(v => {
        
                const q2 = 'INSERT INTO classement(id_tournoi) VALUES (?);'
                connection.query(q2, [[v.equipe_id, result2[0].tournoi_id]], (err) => {
                    if(err){
                        console.log('AUCUN TOURNOI EN COURS') 
                    }
                })
            })
        })
    })
})

export const routerGetRank = express.Router()
routerRank.get('/getClassement', (req, res) => {
    const { page } = req.query
    let offset = (parseInt(page) - 1) * 10
    connection.query('SELECT tournoi_id FROM tournois_id', (err, tournoi_id) => { 
        if(err){        
            console.log('AUCUN TOURNOI EN COURS')
        } else if(tournoi_id.length){
            const q = `SELECT e.nom_equipe, match_joue, gagne, defaite, draw, but_pour, but_contre, diff, points FROM interfoot.classement c JOIN equipes e ON e.id_equipe = c.id_equipe WHERE id_tournoi = ? ORDER BY points DESC, diff DESC LIMIT 10 OFFSET ?;`
            connection.query(q, [tournoi_id[0].tournoi_id, offset], (err, result) => {
                if(err){
                return res.status(500).send('AUCUN TOURNOI EN COURS')
                }
                res.status(200).send(result)
            })
        }
    })
    
})

export const routerCanPassToHuitieme = express.Router()
routerCanPassToHuitieme.get('/peutPasserAuHuitieme', (req, res) => {
    connection.query('SELECT tournoi_id FROM tournois_id', (err, tournoi_id) => {
        if (err) {
            console.log('AUCUN TOURNOI EN COURS')
        } else if (tournoi_id.length == 0 || undefined) {
            console.log('Erreur tournois_id')
        }
        const q1 = 'SELECT * FROM matchs WHERE status = \'A venir\' AND phases = \'classement\' AND tournoi_id = ?;'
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