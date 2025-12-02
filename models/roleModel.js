import bdd from "../config/bdd.js";

const getAllUserRole = async () => {
    const sql = "SELECT id_role, code_role, libelle, description FROM roles";
    const [rows] = await bdd.query(sql);
    return rows;
}

const getUserRoleById = async (id_role) => {
    const sql = "SELECT id_role, code_role, libelle, description FROM roles WHERE id = ?";
    const [rows] = await bdd.query(sql, [id_role, code_role, libelle, description]);
    return rows[0];
}

const createUserRole = async (code_role, libelle, description) => {
    const sql = "INSERT INTO roles (code_role, libelle, description) VALUES (?, ?, ?)";
    const [result] = await bdd.query(sql, [code_role, libelle, description]);
    return result.insertId;
}

const updateUserRole = async (id_role, code_role, libelle, description) => {
    const sql = "UPDATE roles SET code_role = ?, libelle = ?, description = ? WHERE id_role = ?";
    const [result] = await bdd.query(sql, [code_role, libelle, description, id_role]);
}

export default {
    getAllUserRole,
    getUserRoleById,
    createUserRole
}