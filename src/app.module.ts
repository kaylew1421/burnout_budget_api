import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";

import { PrismaService } from "./prisma.service";
import { PlaidController } from "./plaid.controller";
import { HealthController } from "./health.controller";
import { FirebaseService } from "./firebase.service";
import { MeController } from "./me.controller";

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }), // ✅ loads .env
  ],
  controllers: [PlaidController, HealthController, MeController],
  providers: [PrismaService, FirebaseService],
})
export class AppModule {}
