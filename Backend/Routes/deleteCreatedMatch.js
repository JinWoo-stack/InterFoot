import express from 'express'
import { connection } from '../server.js'

export const routerDaleteMatch = express.Router()
routerDaleteMatch.delete('/deleteMatch/:id', (req, res) => {
    const { id } = req.params
    const q = 'DELETE FROM matchs WHERE id_match = ?'
    connection.query(q, [parseInt(id)], (err) => {
        if(err){
            console.log(err)
        }
    })
})

export const routerCancelMatch = express.Router()
routerCancelMatch.put('/cancelMatch', (req, res) => {
    const { id } = req.body
    const q = `UPDATE matchs SET date_match = NULL WHERE id_match = ?;`
    connection.query(q, [id], (err) => {
        if(err) {
            res.send('Erreur dans la base de données')
        }
    })
})