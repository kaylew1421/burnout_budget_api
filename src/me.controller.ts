import { Controller, Get, Req, UseGuards } from "@nestjs/common";
import { FirebaseAuthGuard } from "./firebase-auth.guard";
import { PrismaService } from "./prisma.service";

@Controller("me")
export class MeController {
  constructor(private readonly prisma: PrismaService) {}

  @UseGuards(FirebaseAuthGuard)
  @Get()
  async me(@Req() req: any) {
    const uid: string = req.user?.uid;
    const email: string | null = req.user?.email ?? null;

    if (!uid) return { error: "Missing uid" };

    // Create user on first request, otherwise return existing
    const user = await this.prisma.user.upsert({
      where: { id: uid },
      update: email ? { email } : {},
      create: { id: uid, email: email ?? `${uid}@placeholder.local` },
    });

    return { id: user.id, email: user.email };
  }
}
