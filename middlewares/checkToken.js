import dotenv from "dotenv";
import jsonwebtoken from "jsonwebtoken";
dotenv.config();

const checkToken = (req, res, next) => {
    const headers = res.headers["authorization"];
    
    if (!headers) {
       res.status(401).json({ message: "Vous devez être connecté."}) 
    }
    const token = headers.split(" ")[1];
    if (!token) {
        res.status(401).json({ message: "Vous devez être connecté."})
    } else{
        jsonwebtoken.verify(token, process.env.JWT_SECRET, (err, decoded) => {
            if (err) {
                return res.status(401).json({ message: "Le token est incorrect."})
            }
            req.userId = decoded.id;
            req.userLogin = decoded.login;
            req.role = decoded.role;
            next();
            
        })
    }
}

export default checkToken;