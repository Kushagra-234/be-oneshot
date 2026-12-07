import { Router } from "express";
import { registerUser,updateUser } from "../controllers/user_controller.js";

const router = Router();

router.route("/register").post(registerUser);
router.route("/:id").patch(updateUser)

export default router;
