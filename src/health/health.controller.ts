import { Controller, Get } from "@nestjs/common";
import { PrismaService } from "../prisma.service";

@Controller("health")
export class HealthController {
  constructor(private prisma: PrismaService) {}

  @Get("db")
  async db() {
    const r = await this.prisma.$queryRaw<Array<{ now: string }>>`select now() as now;`;
    return { ok: true, dbNow: r[0]?.now ?? null };
  }
}
