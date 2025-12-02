import usersController from "../controllers/usersController.js";
import checkToken from "../middlewares/checkToken.js";
import express from "express";


const router = express.Router();

router.get("/", usersController.getAllUsers);

router.post("/register", usersController.createUser);

router.put("/:id_user", usersController.updateUser);

router.delete("/:id_user", usersController.deleteUser);

router.get("/login", usersController.login);

router.get("/me", checkToken, usersController.getMe);

router.post("/login", usersController.getUserById);

export default router;