import User from "../model/user.js";
import bcrypt from "bcrypt";

export const getUsers = async (req, res) => {
    try {
        const data = await User.find();
        res.send({ users: data, status: 200 });
    } catch (error) {
        res.send({ message: "Failed to get users", status: 500 })
    }
}

export const createUser = async (req, res) => {
    try {
        const { name, email, password, address } = req.body;

        // 1. Basic validation
        if (!name || !email || !password || !address) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        // 2. Check if user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(409).json({
                message: "User already exists"
            });
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        // 3. Create user
        const user = await User.create({
            name,
            email,
            password: hashedPassword,
            address
        });

        await user.save();

        // 4. Send response
        res.send({
            status:201,
            message: "User created successfully",
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Server error"
        });
    }
};

export const getUserById = async (req, res) => {
    const { id } = req.params;
    try {
        if (!id) {
            return res.status(400).json({
                message: "ID is required"
            });
        } else {
            const user = await User.findOne({ "_id": id });
            res.send({ data: user, status: 200 });
        }

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Server error"
        });
    }
}

export const updateUser = async (req, res) => {
    const { id } = req.params;
    const { name, email, password, address } = req.body;
    try {
        if (!id) {
            return res.status(400).json({
                message: "ID is required"
            });
        } else {
            const user = await User.findOne({ "_id": id });
            if (!user) {
                return res.status(404).json({
                    message: "User not found"
                });
            }
            user.name = name;
            user.email = email;
            user.password = password;
            user.address.city = address.city;
            user.address.state = address.state;
            user.address.pincode = address.pincode;
            await user.save();
            res.send({ data: user, status: 200, message: "User updated successfully" });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Server error"
        });
    }
}

export const deleteUser = async (req, res) => {
    const { id } = req.params;
    try {
        if (!id) {
            return res.status(400).json({
                message: "ID is required"
            });
        } else {
            const user = await User.findOneAndDelete({ "_id": id });
            if (!user) {
                return res.status(404).json({
                    message: "User not found"
                });
            }
            res.send({ data: user, status: 200, message: "User deleted successfully" });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Server error"
        });
    }
}
