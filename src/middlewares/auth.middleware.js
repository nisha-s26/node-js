import jwt from "jsonwebtoken";

export const authMiddleware = async(req,res,next)=>{
    let token;
    const {authorization} = req.headers;
    if(authorization && authorization.startsWith("Bearer")){
        token = authorization.split(" ")[1];
    }
    if(!token){
        return res.status(401).json({ message: "Unauthorized" });
    }
    let decode = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decode;
    next();
}

