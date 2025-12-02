import bdd from "../config/bdd.js";

const getAllUsers = async () => {
    const sql = `SELECT id_user, email, password, prenom, nom,
    telephone, adresse_ligne1, adresse_ligne2, code_postal, ville,
    pays, type_compte, twofa_active, date_creation, derniere_connexion,
    compte_actif, commentaire_interne FROM users`;
    const [rows] = await bdd.query(sql);
    return rows;
}

const getUserById = async (id) => {
    const sql = `SELECT id_user, email, password, prenom, nom,
    telephone, adresse_ligne1, adresse_ligne2, code_postal, ville,
    pays, type_compte, twofa_active, date_creation, derniere_connexion,
    compte_actif, commentaire_interne FROM users WHERE id_user = ?`;
    const [rows] = await bdd.query(sql, [id_user, email, password, prenom, nom,
        telephone, adresse_ligne1, adresse_ligne2, code_postal, ville,
        pays, type_compte, twofa_active, date_creation, derniere_connexion,
        compte_actif, commentaire_interne]);
    return rows[0];
}

const getUserByEmail = async (email) => {
    const sql = "SELECT id_user, email, password FROM users WHERE email = ?";
    const [rows] = await bdd.query(sql, [email]);
    return rows[0];
}

const createUser = async (email, password, prenom, nom) => {
    const sql = `INSERT INTO users (email, password_hash, prenom, nom)
    VALUES (?, ?, ?, ?);`;
    const [result] = await bdd.query(sql, [email, password, prenom, nom]);
    return result.insertId;
}

const updateUser = async (id_user, email, password, prenom, nom) => {
    const sql = "UPDATE users SET email = ?, password_hash = ?, prenom = ?, nom = ? WHERE id_user = ?;";
    const [result] = await bdd.query(sql, [email, password, prenom, nom, id_user]);
    return result.affectedRows;
}

const deleteUser = async (id_user) => {
    const sql = "DELETE FROM users WHERE id_user = ?";
    const [result] = await bdd.query(sql, [id_user]);
    return result.affectedRows;
}


export default {
    getAllUsers,
    getUserById,
    getUserByEmail,
    createUser,
    updateUser,
    deleteUser
}