import { NextFunction, Response } from "express";
import jwt from "jsonwebtoken";
import { AuthenticatedRequest, UserRole } from "../types/auth";

const allowedRoles: UserRole[] = ["admin", "doctor", "receptionist", "patient"];

export function authenticate(req: AuthenticatedRequest, res: Response, next: NextFunction) {
  const header = req.headers.authorization;
  if (!header?.startsWith("Bearer ")) {
    return res.status(401).json({ error: { code: "UNAUTHENTICATED", message: "Bearer token required" } });
  }

  try {
    const secret = process.env.JWT_ACCESS_SECRET;
    if (!secret) throw new Error("JWT_ACCESS_SECRET is not configured");
    const payload = jwt.verify(header.slice(7), secret) as jwt.JwtPayload;
    if (typeof payload.sub !== "string" || !allowedRoles.includes(payload.role as UserRole)) {
      return res.status(401).json({ error: { code: "INVALID_TOKEN", message: "Invalid access token" } });
    }
    req.user = { id: payload.sub, role: payload.role as UserRole };
    next();
  } catch {
    return res.status(401).json({ error: { code: "INVALID_TOKEN", message: "Access token is invalid or expired" } });
  }
}

export function requireRoles(...roles: UserRole[]) {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    if (!req.user) return res.status(401).json({ error: { code: "UNAUTHENTICATED", message: "Sign-in required" } });
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ error: { code: "FORBIDDEN", message: "You do not have permission" } });
    }
    next();
  };
}
