import express from 'express'
import { connection } from '../server.js'

export const routerEquipeParticipante = express.Router()
routerEquipeParticipante.post('/equipeParticipante', (req, res) => {
    const { level } = req.body
    connection.query('SELECT tournoi_id FROM tournois_id;', (err, result) => {
        if (err) {
            console.log(err) 
        } 
        console.log(level)
        level.map((level) => {
            connection.query('SELECT id_equipe FROM equipes WHERE nom_equipe LIKE ?', [`%${level}`], (err, result2) => {
                if (err) {
                    console.log(err)
                }
                result2.map(id => {
                    const q = `INSERT INTO equipe_participante (equipe_id, tournoi_id) VALUES (?);`
                    if (!result.length) {
                        res.send('Aucun tournois en cours')
                    } else {
                        connection.query(q, [[id.id_equipe, result[0].tournoi_id]], (err, result) => {
                            if (err) {
                                return console.log('AUCUN TOURNOI EN COURS')
                            }
                        })  
                    }
                })
            })
        });
        return res.status(200).send('Les équipes sont prêtes !') 
    })

})

export const getTournoisRouter = express.Router()
getTournoisRouter.get('/getTournois', (req, res) => {
    const tournoisQuery = 'SELECT * FROM tournois WHERE status = "en cours";'
    connection.query(tournoisQuery, (err, result) => {
        if (err) {
            console.log(err)
        }
        res.status(200).send(result)
    })
})

// export const getEquipeParticipante = express.Router()
// getEquipeParticipante.get('/equipesAvantTirages', (req, res) => {
//     connection.query('SELECT tournoi_id FROM tournois_id;', (err, result) => {
//         if (err) {
//             console.log(err)
//         } else {
//             const query = `SELECT e.nom_equipe, ep.equipe_id FROM equipe_participante ep JOIN equipes e ON e.id_equipe = ep.equipe_id WHERE ep.tournoi_id = ?;`
//             connection.query(query, [result[0].tournoi_id], (err, equipes) => {
//                 if (err) {
//                     res.status(500).send('ERREUR DANS LA BASE DE DONNEES')
//                 } else {
//                     res.status(200).send(equipes)
//                 }
//             })
//         }
//     })
// })

// export const getEquipeTirees = express.Router()
// getEquipeTirees.get('/equipesApresTirage', (req, res) => {
//     connection.query('SELECT tournoi_id FROM tournois_id;', (err, result) => {
//         if (err) {
//             console.log(err)
//         } else {
//             const query = `SELECT e.nom_equipe FROM equipe_participante ep JOIN equipes e ON e.id_equipe = ep.equipe_id WHERE ep.tournoi_id = ?;`
//             connection.query(query, [result[0].tournoi_id], (err, equipes) => {
//                 if (err) {
//                     res.status(500).send('ERREUR DANS LA BASE DE DONNEES')
//                 } else {
//                     res.status(200).send(equipes)
//                 }
//             })
//         }
//     })
// })

// export const routerEquipesTirees = express.Router()
// routerEquipesTirees.put('/equipesTirees', (req, res) => {
//     const { equipesTirees } = req.body
//     console.log(equipesTirees) 
//     connection.query('SELECT tournoi_id FROM tournois_id;', (err, result) => {
//         if (err) {
//             console.log(err)
//         } else {
//             const query = `UPDATE equipe_participante SET tirage = ? WHERE equipe_id = ? AND tournoi_id = ?;`
//             equipesTirees.map((e, i) => {
//                 connection.query(query, ['selectionné', e.equipe_id, result[0].tournoi_id], (err, result) => {
//                     if (err) {
//                         console.log(err)
//                     } 
//                 })
//             })
//                 res.send('Succès')
//         }
//     })
// })

//Recuperer les équipes avec leurs adversaires
export const routerGetAllTeams = express.Router()
routerGetAllTeams.get('/getAllTeams', (req, res) => {
    connection.query('SELECT tournoi_id FROM tournois_id;', (err, tournoi_id) => {
        if (err) {
            console.log(err)
        }
        //const query = `SELECT e.id_equipe, e.nom_equipe, adversaires FROM equipe_participante ep JOIN equipes e ON e.id_equipe = ep.equipe_id WHERE ep.tournoi_id = ?;`
        const query = `select ep.equipe_id, e.nom_equipe, ANY_VALUE(ep.seed) as seed, group_concat(eq_adv.nom_equipe SEPARATOR ', ') as adversaires  from equipe_participante ep join equipes e on ep.equipe_id = e.id_equipe join equipes eq_adv on JSON_CONTAINS(ep.adversaires->"$.adversaires", CAST(eq_adv.id_equipe as json)) where ep.tournoi_id = ? group by e.nom_equipe;`
        connection.query(query, [tournoi_id[0]?.tournoi_id], (err, teams) => {
            if(err || teams.length === 0) return res.send('Erreur lors de la recuperation des equipes!' + err)
            // const advequery = `select ep.equipe_id, e.nom_equipe, eq_adv.nom_equipe 
            //                     from equipe_participante ep 
            //                     join equipes e on ep.equipe_id = e.id_equipe join equipes eq_adv on 
            //                     JSON_CONTAINS(ep.adversaires->"$.adversaires", CAST(eq_adv.id_equipe as json)) 
            //                     where ep.tournoi_id = 19;`
            // let TeamsWithOpponents = {}
            return res.send(teams)
        })
    })
})