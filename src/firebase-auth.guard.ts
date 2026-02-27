import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from "@nestjs/common";
import { FirebaseService } from "./firebase.service";

@Injectable()
export class FirebaseAuthGuard implements CanActivate {
  constructor(private readonly firebase: FirebaseService) {}

  async canActivate(ctx: ExecutionContext): Promise<boolean> {
    const req = ctx.switchToHttp().getRequest();

    const authHeader = req.headers["authorization"];
    if (!authHeader || typeof authHeader !== "string") {
      throw new UnauthorizedException("Missing Authorization header");
    }

    const match = authHeader.match(/^Bearer (.+)$/i);
    if (!match) throw new UnauthorizedException("Invalid Authorization header");

    const token = match[1].trim();
    try {
      const decoded = await this.firebase.verifyIdToken(token);
      // attach user info to req for controllers
      req.user = { uid: decoded.uid, email: decoded.email ?? null };
      return true;
    } catch {
      throw new UnauthorizedException("Invalid or expired token");
    }
  }
}
