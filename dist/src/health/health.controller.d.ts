import { PrismaService } from "../prisma.service";
export declare class HealthController {
    private prisma;
    constructor(prisma: PrismaService);
    db(): Promise<{
        ok: boolean;
        dbNow: string;
    }>;
}
