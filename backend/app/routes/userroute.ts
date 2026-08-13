import {Router, Request, Response } from "express";

const router = Router();

//Get all users
router.get('/',(req:Request, res:Response) =>{
    res.json({message:"Get all users"})
});

router.get('/:id',(req:Request, res:Response) =>{
  res.json({ message: `Get user ${req.params.id}` });
});

export default router;