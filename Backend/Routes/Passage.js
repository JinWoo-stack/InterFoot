import express from 'express'
import { connection } from '../server.js'

export const routerToEighth = express.Router()

routerToEighth.put('/passerAuHuitieme', (req, res) => {
    
    const UpdateTour = `UPDATE tournois SET phases = 'huitieme' WHERE status = 'en cours';`
    connection.query(UpdateTour, (err) => {
        if(err){
            return res.send('Erreur du serveur')
        }
        res.status(200).send('Le tournoi est maintenant en phase de huitième de finale')
    })
})

export const routerToQuarter = express.Router()

routerToQuarter.put('/passerAuQuart', (req, res) => {
    
    const UpdateTour = `UPDATE tournois SET phases = 'quart' WHERE status = 'en cours';`
    connection.query(UpdateTour, (err) => {
        if(err){
            return res.send('Erreur du serveur')
        }
        res.status(200).send('Le tournoi est maintenant en phase de quart de finale')
    })
})

export const routerToHalf = express.Router()

routerToHalf.put('/passerAuDemi', (req, res) => {
    
    const UpdateTour = `UPDATE tournois SET phases = 'demi' WHERE status = 'en cours';`
    connection.query(UpdateTour, (err) => {
        if(err){
            return res.send('Erreur du serveur')
        }
        res.status(200).send('Le tournoi est maintenant en phase de demi finale')
    })
})

export const routerToFinale = express.Router()

routerToFinale.put('/passerAuFinale', (req, res) => {
    
    const UpdateTour = `UPDATE tournois SET phases = 'finale' WHERE status = 'en cours';`
    connection.query(UpdateTour, (err) => {
        if(err){
            return res.send('Erreur du serveur')
        }
        res.status(200).send('Le tournoi est maintenant en phase finale')
    })
})