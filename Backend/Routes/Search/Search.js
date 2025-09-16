import express from 'express'
import { connection } from '../../server.js'

export const routerSearch = express.Router()
routerSearch.get('/searchTeam', (req, res) => {
    const { nomEquipe } = req.query
    connection.query('SELECT tournoi_id FROM tournois_id;', (err, tournoi_id) => {
        if (err) {
            return res.status(500).send('Erreur Serveur')   
        } else if (tournoi_id.length) {
            const idEquipe = `SELECT id_equipe FROM equipes WHERE nom_equipe = ?;`
            connection.query(idEquipe, [nomEquipe], (err, id_equipe) => {
                if (err) {
                    return res.send('Erreur serveur')
                } else {
                    const getFinishedMatch = `SELECT m.*, e1.nom_equipe as equipe1, e2.nom_equipe as equipe2 FROM matchs m JOIN equipes e1 ON e1.id_equipe = m.id_equipe1 JOIN equipes e2 ON e2.id_equipe = m.id_equipe2 WHERE (id_equipe1 = ? OR id_equipe2 = ?) AND m.status = 'terminé' AND tournoi_id = ? ORDER BY date_match DESC;`
                    connection.query(getFinishedMatch, [id_equipe[0].id_equipe, id_equipe[0].id_equipe, tournoi_id[0].tournoi_id], (err, matchsTerminer) => {
                        if (err) {
                            return res.status(500).send('Erreur serveur')
                        } else {
                            const getFuturMatch = `SELECT m.*, e1.nom_equipe as equipe1, e2.nom_equipe as equipe2 FROM matchs m JOIN equipes e1 ON e1.id_equipe = m.id_equipe1 JOIN equipes e2 ON e2.id_equipe = m.id_equipe2 WHERE (id_equipe1 = ? OR id_equipe2 = ?) AND m.status = 'A venir' AND date_match IS NOT NULL AND tournoi_id = ? ORDER BY date_match DESC;`
                            connection.query(getFuturMatch, [id_equipe[0].id_equipe, id_equipe[0].id_equipe, tournoi_id[0].tournoi_id], (err, matchsAVenir) => {
                                if (err) {
                                    return res.status(500).send('Erreur serveur')
                                } else {
                                    return res.status(200).send({ matchsTerminer, matchsAVenir })
                                }
                            })
                        }
                    })
                }
            })
        }
    })
})

export const routerSuggestSearch = express.Router()
routerSuggestSearch.get('/SearchSuggest', (req, res) => {
    connection.query('SELECT tournoi_id FROM tournois_id;', (err, tournoi_id) => {
        if (err) {
            return res.status(500).send('Erreur Serveur')
        } else if (tournoi_id.length) {
            const equipeQuery = `SELECT e.nom_equipe FROM equipe_participante ep JOIN equipes e ON ep.equipe_id = e.id_equipe WHERE tournoi_id = ?;`
            connection.query(equipeQuery, [tournoi_id[0].tournoi_id], (err, nomEquipe) => {
                if (err) {
                    return res.status(500).send('Erreur serveur lors de la recuperation des nom des équipes' + err)
                } else {
                    return res.status(200).send(nomEquipe)
                }
            })
        }
    })
})

export const routerGetTeamRank = express.Router()
routerGetTeamRank.get('/teamRank', (req, res) => {
    const { nomEquipe } = req.query
    console.log(nomEquipe)
    connection.query('SELECT tournoi_id FROM tournois_id;', (err, tournoi_id) => {
        if (err) {
            return res.status(500).send('Erreur Serveur')
        } else if (tournoi_id.length) {
            const q = `SELECT e.nom_equipe, classement_rangé.* FROM (SELECT *, RANK() OVER (ORDER BY points DESC, diff DESC) as rang FROM classement  WHERE id_tournoi = ?) AS classement_rangé JOIN equipes e ON e.id_equipe = classement_rangé.id_equipe WHERE e.nom_equipe = ? AND classement_rangé.match_joue > 0;`
            connection.query(q, [tournoi_id[0].tournoi_id, nomEquipe], (err, teamRank) => {
                if (err) {
                    return res.status(500).send('Erreur serveur')
                } else {
                    return res.status(200).send(teamRank)
                }
            })
        }
    })
})

export const routerChampions = express.Router()
routerChampions.get('/champions', (req, res) => {
    const q = `SELECT e.nom_equipe FROM tournois t JOIN equipes e ON e.id_equipe = t.champion;`
    connection.query(q, (err, result) => {
        if(err){
            return res.status(500).send('Erreur dans la base de donnée')
        } else {
            const champions = []
            result.map(c => {
                champions.push(c.nom_equipe)
            })
            return res.status(200).send(champions)
        }
    })
})