import { Router } from "express";
import { authenticate, requireRoles } from "../middleware/auth";

export const patientsRouter = Router();

patientsRouter.use(authenticate);

// Reception may register patients. Doctors/admins can also register when authorized.
// Patient data access must additionally enforce clinic scope and patient-specific access.
patientsRouter.post("/", requireRoles("admin", "receptionist", "doctor"), (_req, res) => {
  res.status(501).json({
    error: {
      code: "NOT_IMPLEMENTED",
      message: "Connect patient validation and persistence before enabling registration."
    }
  });
});

patientsRouter.get("/", requireRoles("admin", "receptionist", "doctor"), (_req, res) => {
  res.status(501).json({
    error: {
      code: "NOT_IMPLEMENTED",
      message: "Implement pagination, clinic scoping and authorization before returning patient records."
    }
  });
});
