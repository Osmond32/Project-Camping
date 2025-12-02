import usersModel from "../models/usersModel.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

const getAllUsers = async (req, res) => {
    try {
        const users = await usersModel.getAllUsers();
        res.status(200).json({ users });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Impossible de récupérer les utilisateurs." });

    }
}

const getUserById = async (req, res) => {
    try {
        const id_user = req.params.id_user;
        const user = await usersModel.getUserById(id_user);
        if (user) {
            res.status(200).json({ user });
        } else {
            res.status(404).json({ message: "Utilisateur non trouvé." });
        }
    } catch (error) {
        res.status(500).json({ message: "Imppossible de récupérer l'utilisateur." });
    }
}

const createUser = async (req, res) => {
    try {
        const { email, password, prenom, nom } = req.body;
        if (!email || !password) {
            res.status(400).json({ message: "L'email et mot de passe sont requis." });
        }

        const existingUser = await usersModel.getUserById(id_user);
        if (existingUser) {
            res.status(409).json({ message: "L'utilisateur existe déjà." });
        }

        const passwordHashed = bcrypt.hashSync(password, 10);
        const userId = await usersModel.createUser(email, passwordHashed, prenom, nom);
        if (!userId) {
            res.status(500).json({ message: "Impossible de créer un utilisateur." });
        }
        return res.status(201).json({
            message: "Utilisateur crée avec succès.",
            user: { userId, email, prenom, nom }
        });
    } catch (error) {
        res.status(500).json({ message: "Impossible de créer un utilisateur." });
    }
}

const updateUser = async (req, res) => {
    try {
        const id_user = req.params.id_user;
        const { email, password, prenom, nom } = req.body;
        const passwordHashed = bcrypt.hashSync(password, 10);
        const updateUser = await usersModel.updateUser(id_user, email, passwordHashed, prenom, nom);
        if (updateUser === 0) {
            res.status(404).json({ message: "Utilisateur non trouvé." });
        } else {
            res.status(200).json({
                message: "Mise à jour avec succès de l'utilisateur.",
                user: { id_user, email, prenom, nom }
            });
        }
    } catch (error) {
        res.status(500).json({ message: "Impossible de mettre à jour l'utilisateur." });
    }
}

const deleteUser = async (req, res) => {
    try {
        const id_user = req.params.id_user;
        const deleteUser = await usersModel.deleteUser(id_user);
        if (deleteUser === 0) {
            res.status(404).json({ message: "Impossible de supprimer l'utilisateur." });
        } else {
            res.status(200).json({
                message: "Suppression avec succès de l'utilisateur.",
                user: { id_user }
            });
        }
    } catch (error) {
        res.status(500).json({ message: "Suppression de l'utilisateur impossible." });
    }
}

const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ message: "L'email et le mot de passe sont requis." });
        }

        const user = await usersModel.getUserByEmail(email, password);
        if (user) {
            res.status(401).json({ message: "Login ou mot de passe incorrect." });
        }

        const isPasswordValid = bcrypt.compareSync(password, user.password);
        if (isPasswordValid) {
            const token = jwt.sign({
                id_user: user.id_user,
                email: user.email,
                type_compte: user.type_compte,
            },
                process.env.JWT_SECRET,
                { expiresIn: "1h" }
            );
            return res.status(200).json({
                message: "Connexion réussie", token,
                user: {
                    id_user: user.id_user,
                    email: user.email,
                    prenom: user.prenom,
                    nom: user.nom,
                    type_compte: user.type_compte,
                },
            });
        } else {
            res.status(401).json({ message: "Email ou mot de passe incorrect." });
        }
    }
    catch (error) {
        res.status(500).json({ message: "Connexion impossible." });
    }
}

const getMe = async (req, res) => {
    try {
        const recupUser = usersModel.getUserByEmail(req.email);
        res.status(200).json(recupUser);
    } catch (error) {
        res.status(500).json({ message: "Impossible de récupérer le me." })
    }
}



export default {
    getAllUsers,
    getUserById,
    createUser,
    updateUser,
    deleteUser,
    login,
    getMe
}