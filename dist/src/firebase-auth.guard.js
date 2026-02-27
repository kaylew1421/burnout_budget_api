"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FirebaseAuthGuard = void 0;
const common_1 = require("@nestjs/common");
const firebase_service_1 = require("./firebase.service");
let FirebaseAuthGuard = class FirebaseAuthGuard {
    constructor(firebase) {
        this.firebase = firebase;
    }
    async canActivate(ctx) {
        const req = ctx.switchToHttp().getRequest();
        const authHeader = req.headers["authorization"];
        if (!authHeader || typeof authHeader !== "string") {
            throw new common_1.UnauthorizedException("Missing Authorization header");
        }
        const match = authHeader.match(/^Bearer (.+)$/i);
        if (!match)
            throw new common_1.UnauthorizedException("Invalid Authorization header");
        const token = match[1].trim();
        try {
            const decoded = await this.firebase.verifyIdToken(token);
            req.user = { uid: decoded.uid, email: decoded.email ?? null };
            return true;
        }
        catch {
            throw new common_1.UnauthorizedException("Invalid or expired token");
        }
    }
};
exports.FirebaseAuthGuard = FirebaseAuthGuard;
exports.FirebaseAuthGuard = FirebaseAuthGuard = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [firebase_service_1.FirebaseService])
], FirebaseAuthGuard);
//# sourceMappingURL=firebase-auth.guard.js.map