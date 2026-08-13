import {Router, Request, Response} from "express"
import {getallUsers, getUserById} from "../controllers/userControllers.js"

const router = Router();

router.get('/users',getallUsers);
router.get('/users/:id',getUserById);

export default router;