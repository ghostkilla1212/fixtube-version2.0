// 1. Definition eines Typs (Interface) für die Datenstruktur
interface User {
  id: number;
  name: string;
  email: string;
  role: 'Admin' | 'User' | 'Guest'; // Union Type: Erlaubt nur diese drei Werte
  createdAt: Date;
}

// 2. Eine asynchrone Funktion mit expliziten Typen für Parameter und Rückgabewert
async function fetchUserById(userId: number): Promise<User> {
  console.log(`📡 Lade Daten für User-ID: ${userId}...`);
  
  // Kurze Verzögerung simulieren
  await new Promise(resolve => setTimeout(resolve, 1500));

  // Daten zurückgeben, die exakt dem User-Interface entsprechen
  return {
    id: userId,
    name: "Alex Schmidt",
    email: "alex.schmidt@example.com",
    role: "Admin",
    createdAt: new Date()
  };
}

// 3. Hauptfunktion zur Ausführung
async function main() {
  try {
    const user = await fetchUserById(42);
    
    // Dank TypeScript hast du hier volles Autocomplete im Editor!
    console.log(`\n✅ User erfolgreich geladen:`);
    console.log(`- Name: ${user.name}`);
    console.log(`- Rolle: ${user.role} (Ist Admin? ${user.role === 'Admin' ? 'Ja' : 'Nein'})`);
    console.log(`- Registriert am: ${user.createdAt.toLocaleDateString()}`);
    
    // Ein Fehler, den TypeScript sofort im Editor markieren würde:
    // user.role = "SuperUser"; // ❌ Fehler: Typ '"SuperUser"' ist nicht zuweisbar...
    
  } catch (error) {
    console.error("Etwas ist schiefgelaufen:", error);
  }
}

// Ausführen
main();
