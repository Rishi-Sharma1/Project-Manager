import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

export const hashPassword = async(password)=>{
    return await bcrypt.hash(password,10);
}

export const comparePassword = async(password, hashPassword)=>{
    return await bcrypt.compare(password, hashPassword);
}

export const generateToken = (userId)=>{
    return jwt.sign(
        {id:userId},
        process.env.JWT_SECRET,
        {expiresIn:'7d'}
    )
}