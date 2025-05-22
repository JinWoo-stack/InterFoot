/*export const valide = (mdp) => {
    if(mdp === 'Sololevel'){
        return true;
    } else {
        return false;
    }
} */

/* 
import express from 'express'
import mysql from 'mysql2'
import cors from 'cors'
import { connection } from '../../../Backend/server.js'

const loginRouter = express.Router()
 
loginRouter.post('/login', (req, res) => {
    const q = `SELECT * FROM login;`

    connection.query(q, (err, data) => {
        if(err) return res.json(err)
        res.send(data)
    console.log(data)
    })
})
export default loginRouter
*/