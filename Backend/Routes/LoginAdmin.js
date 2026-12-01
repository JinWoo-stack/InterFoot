import express from 'express'
import { connection } from '../server.js'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'   

export const routerRegister = express.Router()
routerRegister.post('/register', (req, res) => {
    const { username, password } = req.body
    const checkUser = 'SELECT * FROM login_admin WHERE username = ?;'
    connection.query(checkUser, [username], (err, user) => {
        if (err) {
            return res.status(404).send(err)
        }
        if (user.length) {
            return res.status(200).send({ status: 'User already exist!' })
        }
        //Hash password
        const salt = bcrypt.genSaltSync(10)
        const hashedPassword = bcrypt.hashSync(password, salt)
        const addUser = 'INSERT INTO login_admin (username, password) VALUES (?, ?);'
        connection.query(addUser, [username, hashedPassword], (err, result) => {
            if (err) {
                return res.status(200).send({ status: 'failed' })
            }
            res.status(200).send({ status: 'success' })
        })
    })
})

export const routerLogin = express.Router()
routerLogin.post('/adminPage', (req, res) => {
    const { username, password } = req.body
    const q = `SELECT * FROM login_admin WHERE username = ?;`
    connection.query(q, [username], (err, results) => {
        if (err) {
            return res.send({ error: err.message })
        }
        if (results.length === 0) {
            return res.status(404).json({ error: 'User not found' })
        }
        const checkHashedPassword = bcrypt.compareSync(password, results[0].password)
        if (!checkHashedPassword) {
            return res.status(403).json({ error: 'Invalid username or password' })
        } else {
            const generateToken = jwt.sign({ username: username }, "IMPORTANT_SECRET")
            return res.status(200).json(generateToken)
        }
    })
})

function verifyToken(req, res, next){
    const authheader = req.headers['authorization']
    const token = authheader && authheader.split(' ')[1]
    if(!token) return res.sendStatus(401)

    jwt.verify(token, "IMPORTANT_SECRET", (err, user) => {
        if(err) return res.sendStatus(403) 
        req.user = user
        next()
    })
}

export const routerAdminSecure = express.Router()
routerAdminSecure.get('/adminSecure', verifyToken, (req, res) => {
    res.send('Bienvenue Admin')
}) 


