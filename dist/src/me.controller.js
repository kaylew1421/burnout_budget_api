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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MeController = void 0;
const common_1 = require("@nestjs/common");
const firebase_auth_guard_1 = require("./firebase-auth.guard");
const prisma_service_1 = require("./prisma.service");
let MeController = class MeController {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async me(req) {
        const uid = req.user?.uid;
        const email = req.user?.email ?? null;
        if (!uid)
            return { error: "Missing uid" };
        const user = await this.prisma.user.upsert({
            where: { id: uid },
            update: email ? { email } : {},
            create: { id: uid, email: email ?? `${uid}@placeholder.local` },
        });
        return { id: user.id, email: user.email };
    }
};
exports.MeController = MeController;
__decorate([
    (0, common_1.UseGuards)(firebase_auth_guard_1.FirebaseAuthGuard),
    (0, common_1.Get)(),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], MeController.prototype, "me", null);
exports.MeController = MeController = __decorate([
    (0, common_1.Controller)("me"),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], MeController);
//# sourceMappingURL=me.controller.js.map