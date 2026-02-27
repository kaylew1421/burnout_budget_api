import { PrismaService } from "./prisma.service";
export declare class MeController {
    private readonly prisma;
    constructor(prisma: PrismaService);
    me(req: any): Promise<{
        error: string;
        id?: undefined;
        email?: undefined;
    } | {
        id: string;
        email: string;
        error?: undefined;
    }>;
}
