import logServiceConnect from '@/bootstrap/utils/logServiceConnect';
import ENV from '@/env';
import { type App, cert, getApp, getApps, initializeApp } from 'firebase-admin/app';
import { Auth, getAuth } from 'firebase-admin/auth';

class FirebaseProvider {
  private firebaseApp: App;
  private firebaseAuth: Auth;

  private initFirebaseApp = (): App => {
    try {
      const serviceAccount = JSON.parse(ENV.FIREBASE_CERT);
      const app = initializeApp({ credential: cert(serviceAccount) });
      return app;
    } catch (err) {
      throw new Error(`❌ ERROR : Firebase initialization failed`, { cause: err });
    }
  };

  public async checkConnection(): Promise<void> {
    try {
      await this.firebaseAuth.listUsers(1);
      logServiceConnect('Firebase');
    } catch (err) {
      throw new Error(`❌ ERROR : Firebase check failed`, { cause: err });
    }
  }

  constructor() {
    const isFirebaseInitialized = getApps().length > 0;
    this.firebaseApp = isFirebaseInitialized ? getApp() : this.initFirebaseApp();
    this.firebaseAuth = getAuth(this.firebaseApp);
  }

  public getAuth(): Auth {
    return this.firebaseAuth;
  }
}

export const firebaseProvider = new FirebaseProvider();
