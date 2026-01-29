import bcrypt from "bcrypt";
import { Auth } from "../model/auth.js";
import jwt from "jsonwebtoken";

export const signUp = async (req, res) => {
    const { name, email, password } = req.body;
    try {
        if (!name || !email || !password) {
            return res.status(400).json({ message: "All fields are required" });
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const data = await Auth.create({ name, email, password: hashedPassword });
        res.status(201).json({ message: "User created successfully", data });
    } catch (error) {
        res.status(500).json({ message: "Internal server error" });
    }
}

export const logIn = async (req, res) => {
    const {email, password} = req.body;
    try{
        const account = await Auth.findOne({email})
        if(!account){
            return res.status(400).json({ message: "Invalid email or password" });
        }
        const isPasswordValid = await bcrypt.compare(password, account.password);
        if(!isPasswordValid){
            return res.status(400).json({ message: "Invalid email or password" });
        }
        // Generate JWT token
        const token = jwt.sign({ id: account._id }, process.env.JWT_SECRET, { expiresIn: `${process.env.JWT_EXPIRES_IN}` });
        res.status(200).json({ message: "User logged in successfully", token });
    } catch (error) {
        res.status(500).json({ message: "Internal server error" });
    }
}

export const logoutUser = (req, res) => {
    res.send("User logout")
}

export const refreshToken = (req, res) => {
    res.send("Refresh token")
}

export const changePassword = (req, res) => {
    res.send("Change password")
}

export const resetPassword = (req, res) => {
    res.send("Reset password")
}   
