import express from 'express'
import { connection } from '../server.js'

export const routerEquipe = express.Router()

routerEquipe.get('/equipes', (req, res) => {
    connection.query('SELECT tournoi_id FROM tournois_id;', (err, result) => {
        if (err) {
            return res.status(500).send('Erreur Serveur')
        } else if (result.length) {
            const q = 'SELECT e.nom_equipe FROM interfoot.equipe_participante ep JOIN equipes e ON e.id_equipe = ep.equipe_id JOIN classement c ON c.id_equipe = e.id_equipe WHERE tournoi_id = ? AND match_joue = (SELECT MIN(match_joue) from classement WHERE match_joue BETWEEN 0 AND 4);'
            connection.query(q, [result[0].tournoi_id], (err, result) => {
                if (err) {
                    return console.log(err)
                }
                res.send(result)
            })
        }
    })
})


export const routerSeeds = express.Router()
routerSeeds.post('/assign-seeds', async (req, res) => {
    try {
        connection.query('SELECT tournoi_id FROM tournois_id;', (err, result) => {
            if (err) {
                return res.status(500).send('Erreur Serveur')
            }
            connection.query("SELECT equipe_id FROM equipe_participante WHERE tournoi_id = ?", [result[0].tournoi_id], (err, rows) => {

                if (!rows.length) {
                    return res.status(400).json({ error: "No teams" });
                }

                // Melanger les équipes
                const equipes = rows.map(r => r.equipe_id).sort(() => Math.random() - 0.5);
                const P = 4;
                const taillePot = Math.ceil(equipes.length / P);

                try {
                    for (let i = 0; i < equipes.length; i++) {
                        const seed = Math.floor(i / taillePot) + 1;
                        connection.query("UPDATE equipe_participante SET seed = ? WHERE equipe_id = ? AND tournoi_id = ?", [seed, equipes[i], result[0].tournoi_id]);
                    }
                    res.json({ message: "Seeds assigned" });
                } catch (err) {
                    connection.rollback();
                    throw err;
                }
            })
        })
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Server error" });
    }
});

export const routerGenererMatchs = express.Router()
routerGenererMatchs.post('/generer-matchs', (req, res) => {
    try {
        connection.query('SELECT tournoi_id FROM tournois_id;', (err, result) => {
            if (err) {
                return res.status(500).send('Erreur Serveur')
            }
            const P = 4;
            const rounds = 3;
            // Les équipes groupés par seed
            connection.query("SELECT equipe_id, seed FROM equipe_participante WHERE tournoi_id = ? ORDER BY seed, RAND()", [result[0].tournoi_id], (err, rows) => {

                //Mettre à jour le tableau de classement
                rows.map(r => {
                    const q2 = 'INSERT INTO classement(id_equipe, id_tournoi) VALUES (?, ?);'
                    connection.query(q2, [r.equipe_id, result[0]?.tournoi_id], (err) => {
                        if (err) {
                            console.log('AUCUN TOURNOI EN COURS')
                        }
                    })
                })

                const pots = {};
                for (let s = 1; s <= P; s++) pots[s] = [];
                rows.forEach(r => pots[r.seed].push(r.equipe_id));


                // Chaque pot ne doit pas être vide
                for (let s = 1; s <= P; s++) {
                    if (!pots[s].length) return res.status(400).json({ error: `Pot ${s} is empty` });
                }

                const matchesSet = new Set(); // stoque "min-max" string pour eviter les duplications
                const matches = [];

                // Paires de pots choisies pour 3 matchs par équipe 
                const pairs = [
                    [1, 2], 
                    [3, 4],
                    [1, 3], 
                    [2, 4],
                    [1, 4], 
                    [2, 3]
                ];

                for (const [i, target] of pairs) {
                    if(i > target) continue;
                    const arrA = pots[i].slice().sort(() => Math.random() - 0.5);
                    const arrB = pots[target].slice().sort(() => Math.random() - 0.5); 
                    const len = Math.min(arrA.length, arrB.length);

                    for (let k = 0; k < len; k++) {
                        const a = arrA[k];
                        const b = arrB[k];
                        const key = a < b ? `${a}-${b}` : `${b}-${a}`;
                        if (!matchesSet.has(key)) {
                            matchesSet.add(key);
                            matches.push({ equipe1: a, equipe2: b }); 
                        }
                    }
                }
                try {
                    for (const m of matches) {
                        connection.query("INSERT INTO matchs (id_equipe1, id_equipe2, tournoi_id, phases) VALUES (?, ?, ?, ?)", [m.equipe1, m.equipe2, result[0].tournoi_id, 'classement']);
                    }
                    connection.commit();
                    // Étape finale : mettre à jour la colonne tirage pour chaque équipe
                    connection.query("SELECT equipe_id FROM equipe_participante WHERE tournoi_id = ?;", [result[0].tournoi_id], (err, allTeams) => {
                        for (const team of allTeams) {
                            const teamId = team.equipe_id;

                            // Cherche tous les adversaires de cette équipe dans les matchs générés
                            connection.query(`
    SELECT 
      CASE 
        WHEN id_equipe1 = ? THEN id_equipe2
        ELSE id_equipe1
      END AS adversaire
    FROM matchs
    WHERE (id_equipe1 = ? OR id_equipe2 = ?) AND phases = 'classement' 
  `, [teamId, teamId, teamId], (err, row) => {
                                if (err) {
                                    return console.log('Erreur lors de la mise à jour des adversaires de chaque équipe')
                                }
                                // Liste des adversaires trouvés
                                /*const adversaires = row.map(r => r.adversaire);*/
                                const adversaires = [...new Set(row.map((r) => r.adversaire))].slice(0, 3); 
                                // Met à jour la colonne adversaires (JSON)
                                connection.query("UPDATE equipe_participante SET adversaires = ? WHERE equipe_id = ? AND tournoi_id = ?;",
                                    [JSON.stringify({ adversaires }), teamId, result[0].tournoi_id], (err) => {
                                        if (err) {
                                            res.send('Erreur lors de la mise à jour des adversaires de chaque équipe')
                                        }
                                    }
                                );
                            });
                        }
                    });
                    res.json({ message: "Matches generated", totalMatches: matches.length });
                } catch (err) {
                    connection.rollback();
                    throw err;
                }
            })
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Server error" });
    }
});


export const disbaleButtonRouter = express.Router()
disbaleButtonRouter.get('/isSeedsAndMatchsGenerated', (req, res) => {
    connection.query('SELECT tournoi_id FROM tournois_id;', (err, result) => {
        if (err) {
            return res.status(500).send('Erreur Serveur')
        }
        connection.query('SELECT seed FROM equipe_participante WHERE tournoi_id = ? AND seed IS NOT NULL;', [result[0]?.tournoi_id], (err, seeds) => {
            if (err) {
                return res.send('Error database!')
            }
            connection.query('SELECT * FROM matchs WHERE phases = "classement" AND tournoi_id = ?;', [result[0]?.tournoi_id], (err, rankingMatchs) => {
                if (err) {
                    return res.send('Error database!')
                }
                return res.status(200).send({ seeds, rankingMatchs })
            })
        })
    })
})

