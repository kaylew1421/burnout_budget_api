import { Injectable } from "@nestjs/common";
import * as admin from "firebase-admin";

function requireEnv(name: string) {
  const v = process.env[name];
  if (!v) throw new Error(`Missing env var: ${name}`);
  return v;
}

@Injectable()
export class FirebaseService {
  private app: admin.app.App;

  constructor() {
    if (admin.apps.length) {
      this.app = admin.app();
      return;
    }

    const projectId = requireEnv("FIREBASE_PROJECT_ID");
    const clientEmail = requireEnv("FIREBASE_CLIENT_EMAIL");
    // Neon/CI often stores private keys with \n escapes
    const privateKey = requireEnv("FIREBASE_PRIVATE_KEY").replace(/\\n/g, "\n");

    this.app = admin.initializeApp({
      credential: admin.credential.cert({
        projectId,
        clientEmail,
        privateKey,
      }),
    });
  }

  verifyIdToken(idToken: string) {
    return admin.auth().verifyIdToken(idToken);
  }
}
