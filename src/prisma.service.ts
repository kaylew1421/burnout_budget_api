import { Injectable, OnModuleInit } from "@nestjs/common";
import { PrismaClient } from "@prisma/client";

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit {
  async onModuleInit() {
    const host = process.env.DATABASE_URL?.split("@")[1]?.split("/")[0];
    console.log("[Prisma] Connecting to:", host);
    await this.$connect();
  }
}
