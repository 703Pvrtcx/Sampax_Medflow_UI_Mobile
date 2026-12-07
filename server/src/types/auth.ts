import { Request } from "express";

export type UserRole = "admin" | "doctor" | "receptionist" | "patient";

export interface AuthUser {
  id: string;
  role: UserRole;
}

export interface AuthenticatedRequest extends Request {
  user?: AuthUser;
}
