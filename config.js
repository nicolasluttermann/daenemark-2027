// ===== Einstellungen der LAN-Website =====
// 1) firebase: hier die Werte aus der Firebase-Konsole einfügen (Projekteinstellungen > Deine Apps > Web-App).
//    Solange apiKey leer ist, läuft die Seite im Demo-Modus (Daten nur im eigenen Browser).
// 2) passCheck: Prüfwert des Gruppenpassworts. Neuen Wert erzeugen mit passwort.html (gleicher Ordner).
//    Achtung: Passwort ändern = neuer, leerer Kalender. Also vor dem Teilen festlegen.
window.LAN_CONFIG = {
  firebase: {
    apiKey: "AIzaSyAOZ2S_g2ldSm4wTygcwcd94B7fh8WxfKo",
    authDomain: "daenemark-2027.firebaseapp.com",
    projectId: "daenemark-2027",
    storageBucket: "daenemark-2027.firebasestorage.app",
    messagingSenderId: "187083467256",
    appId: "1:187083467256:web:3ffce9dfdc3bb9dd518e0d"
  },
  passCheck: "ff396b271662df41eeaf70e19b1dec36ffcf17c05b1298ae216b017aef6f0feb"
};
