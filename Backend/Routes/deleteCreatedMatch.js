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