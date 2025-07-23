import express from 'express'
import { connection } from '../../server.js'

export const routerChangeDate = express.Router()
routerChangeDate.put('/changeDateMatch', (req, res) => {
    const { id, date } = req.body
    console.log(date)
    const q = `UPDATE matchs SET date_match = ? WHERE id_match = ?;`
    connection.query(q, [date, id], (err) => {
        if(err){
            return res.status(500).send('Erreur serveur')
        }
    })
})  