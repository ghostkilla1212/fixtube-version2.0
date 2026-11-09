// 1. Typen und Interfaces definieren
export interface LoginResult {
  success: boolean;
  token?: string;
  error?: string;
}

export interface ValidationError {
  field: 'email' | 'password';
  message: string;
}

// 2. Validierungs-Klasse (Business Logic)
export class LoginValidator {
  private static readonly EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  public static validate(email: string, passwort: string): ValidationError[] {
    const errors: ValidationError[] = [];

    if (!email) {
      errors.push({ field: 'email', message: 'E-Mail darf nicht leer sein.' });
    } else if (!this.EMAIL_REGEX.test(email)) {
      errors.push({ field: 'email', message: 'Ungültiges E-Mail-Format.' });
    }

    if (!passwort) {
      errors.push({ field: 'password', message: 'Passwort darf nicht leer sein.' });
    } else if (passwort.length < 6) {
      errors.push({ field: 'password', message: 'Passwort muss mindestens 6 Zeichen lang sein.' });
    }

    return errors;
  }
}

// 3. API-Service für den eigentlichen Login-Request
export class AuthService {
  private static readonly API_URL = 'https://deine-seite.de';

  public static async loginUser(email: string, passwort: string): Promise<LoginResult> {
    try {
      const response = await fetch(this.API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password: passwort }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        return {
          success: false,
          error: errorData.message || 'Login fehlgeschlagen. Bitte Zugangsdaten prüfen.',
        };
      }

      const data = await response.json();
      return {
        success: true,
        token: data.token, // JWT-Token vom Server
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Netzwerkfehler aufgetreten.',
      };
    }
  }
}
