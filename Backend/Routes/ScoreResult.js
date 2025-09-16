import express from 'express'
import { connection } from '../server.js'

export const routerScore = express.Router()
routerScore.put('/scoreMatch/:id', (req, res) => {

    const { id } = req.params
    const { scroreEquipe1, scroreEquipe2 } = req.body

    const updateMarchQuery = 'UPDATE matchs SET scrore_equipe1 = ?, scrore_equipe2 = ?, status = ? WHERE phases = \'classement\' AND id_match = ?'
    connection.query(updateMarchQuery, [parseInt(scroreEquipe1), parseInt(scroreEquipe2), 'terminé', parseInt(id)], (err) => {
        if (err) {
            console.log(err)
        }
        const getMatchQuery = 'SELECT id_equipe1, id_equipe2 FROM matchs WHERE id_match = ?;'
        connection.query(getMatchQuery, [parseInt(id)], (err, match) => {
            if (err) {
                return res.status(500).send('ERREUR SERVEUR!')
            } else {

                const { id_equipe1, id_equipe2 } = match[0]

                //Calculer les valeurs pour chaque equipe:
                let pointequipe1 = 0
                let pointequipe2 = 0
                let victoireequipe1 = 0
                let victoireequipe2 = 0
                let nullEquipe1 = 0
                let nullEquipe2 = 0
                let defaiteEquipe1 = 0
                let defaiteEquipe2 = 0
                let diffEquipe1 = scroreEquipe1 - scroreEquipe2
                let diffEquipe2 = scroreEquipe2 - scroreEquipe1

                if (scroreEquipe1 > scroreEquipe2) {
                    pointequipe1 = 3
                    victoireequipe1 = 1
                    defaiteEquipe2 = 1
                } else if (scroreEquipe1 < scroreEquipe2) {
                    pointequipe2 = 3
                    victoireequipe2 = 1
                    defaiteEquipe1 = 1
                } else {
                    pointequipe1 = 1
                    pointequipe2 = 1
                    nullEquipe1 = 1
                    nullEquipe2 = 1
                }

                //Mise à jour du classement pour l'équipe1:
                try {

                    const updateClassementEquipe1Query =
                        ` UPDATE classement SET  match_joue = match_joue + 1, gagne = gagne + ?, defaite = defaite + ?, draw = draw + ?, but_pour = but_pour + ?, but_contre = but_contre + ?, diff = diff + ?, points = points + ? WHERE id_equipe = ? `
                    connection.query(updateClassementEquipe1Query, [
                        victoireequipe1,
                        defaiteEquipe1,
                        nullEquipe1,
                        parseInt(scroreEquipe1),
                        parseInt(scroreEquipe2),
                        diffEquipe1,
                        pointequipe1,
                        id_equipe1
                    ])
                    //Mise à jour du classement pour l'équipe1:
                    const updateClassementEquipe2Query = ` UPDATE classement SET  match_joue = match_joue + 1, gagne = gagne + ?, defaite = defaite + ?, draw = draw + ?, but_pour = but_pour + ?, but_contre = but_contre + ?, diff = diff + ?, points = points + ? WHERE id_equipe = ? `

                    connection.query(updateClassementEquipe2Query, [
                        victoireequipe2,
                        defaiteEquipe2,
                        nullEquipe2,
                        parseInt(scroreEquipe2),
                        parseInt(scroreEquipe1),
                        diffEquipe2,
                        pointequipe2,
                        id_equipe2
                    ])
                } catch (e) {
                    console.log(e.message)
                } 
                return res.status(200).send('OK !')
            }
        })
    })
})

export const routerButeurs = express.Router()
routerButeurs.post('/AddButeur', (req, res) => {
    const { matchId, buteurs } = req.body
    connection.query('SELECT tournoi_id FROM tournois_id', (err, tournoi_id) => {
        if (err) {
            console.log('AUCUN TOURNOI EN COURS')
        } else if (tournoi_id.length) {
            const q = `INSERT INTO buts (match_id, nom_joueur, minute, equipe, tournoi_id) VALUE(?, ?, ?, ?, ?)`
            buteurs.map(b => {
                connection.query(q, [matchId, b.joueur, b.minute, b.equipe, tournoi_id[0].tournoi_id], (err) => {
                    if (err) {
                        return res.status(500).send('Erreur de la base de donnée lors de l\'enregistrement des buteurs')
                    }
                })
            })
        }
    })
})

export const routerGetButeur = express.Router()
routerGetButeur.get('/getButeur', (req, res) => {
    //const { id } = req.params
    connection.query('SELECT tournoi_id FROM tournois_id', (err, tournoi_id) => {
        if (err) {
            console.log('AUCUN TOURNOI EN COURS')
        } else if (tournoi_id.length) {
            const q = `SELECT nom_joueur as joueur, minute, equipe FROM buts b JOIN matchs m ON b.match_id = m.id_match WHERE tournoi_id = ?;`
            connection.query(q, [tournoi_id[0].tournoi_id], (err, buteurs) => {
                if (err) {
                    return res.status(500).send('ERREUR DE LA BASE DE DONNEE')
                } else {
                    return res.status(200).send(buteurs)
                }
            })
        }
    })
}) 

export const routerGetAllButeur = express.Router()
routerGetButeur.get('/getAllButeur', (req, res) => {
    connection.query('SELECT tournoi_id FROM tournois_id', (err, tournoi_id) => {
        if (err) {
            console.log('AUCUN TOURNOI EN COURS')
        } else if (tournoi_id.length) {
            const q = `SELECT nom_joueur as joueur, minute, equipe FROM buts WHERE tournoi_id = ?;`
            connection.query(q, [tournoi_id[0].tournoi_id], (err, buteurs) => {
                if (err) {
                    return res.status(500).send('ERREUR DE LA BASE DE DONNEE')
                } else {
                    return res.status(200).send(buteurs)
                }
            })
        }
    })
})

export const routerGetMeilleurButeur = express.Router()
routerGetMeilleurButeur.get('/getMeilleurButeur', (req, res) => {
    connection.query('SELECT tournoi_id FROM tournois_id', (err, tournoi_id) => {
        if (err) {
            console.log('AUCUN TOURNOI EN COURS')
        } else {
            const q = `SELECT nom_joueur, equipe FROM buts WHERE tournoi_id = ?;`
            connection.query(q, [tournoi_id[0].tournoi_id], (err, result) => {
                if(err){
                    return res.status(500).send('Erreur lors de la recupération des buteurs')
                } else {
                    return res.status(200).send(result)
                }
            })
        }
    })
})