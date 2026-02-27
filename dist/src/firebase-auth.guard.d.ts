import { CanActivate, ExecutionContext } from "@nestjs/common";
import { FirebaseService } from "./firebase.service";
export declare class FirebaseAuthGuard implements CanActivate {
    private readonly firebase;
    constructor(firebase: FirebaseService);
    canActivate(ctx: ExecutionContext): Promise<boolean>;
}
