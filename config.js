window.LAN_CONFIG = {
  firebase: {
    apiKey: "AIzaSyAOZ2S_g2ldSm4wTygcwcd94B7fh8WxfKo",
    authDomain: "daenemark-2027.firebaseapp.com",
    projectId: "daenemark-2027",
    storageBucket: "daenemark-2027.firebasestorage.app",
    messagingSenderId: "187083467256",
    appId: "1:187083467256:web:3ffce9dfdc3bb9dd518e0d"
  },
  spotify: { clientId: "68e6d525ea9642fcb58d3ff88bbe96bf" },
  // pYo-Score-Challenge: hier Zeitraum, Gewichtung und Mindestspiele ändern (danach in index.html die Zahl bei config.js?v= erhöhen)
  challenge: {
    start: "2026-12-19T00:00:00+01:00", // Beginn (deutsche Zeit, +01:00 = Winterzeit)
    end: "2027-03-28T23:59:59+02:00",   // letzte Sekunde, in der ein Spiel noch beginnen darf (+02:00 = Sommerzeit)
    virtualWins: 50,                     // pYo Score = (Siege + virtualWins) / (Spiele + virtualGames) × 100
    virtualGames: 100,
    minGames: 50                         // Mindestspiele je Queue für die Wertung
  },
  passCheck: "ff396b271662df41eeaf70e19b1dec36ffcf17c05b1298ae216b017aef6f0feb"
};
