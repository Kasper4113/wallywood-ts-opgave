

import { Router } from "express";
import { authController } from "../controllers/authController.js";
import { userController } from "../controllers/userController.js";
import { Role } from "../generated/prisma/enums.js";

const router = Router();

// Login endpoint
router.post("/login", authController.authenticate);

router.get("/authorize", authController.authorize, userController.getRecords);

router.get("/admin", authController.authorize, authController.requireRole(Role.ADMIN), userController.getRecords);

router.get("/users", authController.authorize, authController.requireRole(Role.USER, Role.ADMIN), (req, res) => {
  res.json({ message: "Access granted" });
});

router.post("/refresh", authController.refreshAccessToken);

router.post("/logout", authController.authorize, authController.logout);

export const authRouter = router;