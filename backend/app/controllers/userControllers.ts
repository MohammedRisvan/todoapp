import { Request, Response } from "express";

const users = [
    {id:1, name:"Mohammed",email:"mohammed@gmail.com"},
    {id:2, name:"Risvan",email:"risvan@gmail.com"},
    {id:3, name:"perayil",email:"perayil@gmail.com"},
];

// Get all users
export const getallUsers = (req:Request, res:Response)=>{
    res.status(200).json(users)
};

//Get a single user By ID
export function getUserById(req:Request,res:Response){

const userId = parseInt(req.params.id as string, 10);
const user = users.find(u => u.id === userId)
if(!user)return res.status(404).json({message: "User Not found"})
    res.status(200).json(user);
}