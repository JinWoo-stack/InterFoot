import express from 'express'
import { connection } from '../server.js'

export const routerEquipeParticipante = express.Router()
routerEquipeParticipante.post('/equipeParticipante', (req, res) => {
    const {level} = req.body
    connection.query('SELECT tournoi_id FROM tournois_id;', (err, result) => {
        if(err){
            console.log(err)
        }
        level.map((level) => {
        connection.query('SELECT id_equipe FROM equipes WHERE nom_equipe LIKE ?', [`%${level}`], (err, result2) => {
            if(err){
                console.log(err)
            }
            result2.map(id => {
                const q = `INSERT INTO equipe_participante (equipe_id, tournoi_id) VALUES (?);`
                if(!result.length){
                    res.send('Aucun tournois en cours')
                }else{
                    connection.query(q, [[id.id_equipe, result[0].tournoi_id]], (err, result) => {
                        if(err){
                             return console.log('AUCUN TOURNOI EN COURS') 
                        }
                    })
                }
            })
        })
        });
    })
   
})

export const getTournoisRouter = express.Router()
getTournoisRouter.get('/getTournois', (req, res) => {
    const tournoisQuery = 'SELECT * FROM tournois WHERE status = "en cours";'
    connection.query(tournoisQuery, (err, result) => {
        if(err){
            console.log(err)
        }
        res.status(200).send(result)
    })
})
