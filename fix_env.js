const fs = require('fs');
const path = require('path');

const content = `NEXT_PUBLIC_TMDB_API_KEY=your_tmdb_api_key_here
NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSyBghc7L_1HNeiiksf60SAlm1QUIUDuf_Qg
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=netflix-clone-3ad20.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=netflix-clone-3ad20
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=netflix-clone-3ad20.firebasestorage.app
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=191890204922
NEXT_PUBLIC_FIREBASE_APP_ID=1:191890204922:web:88fcc0d1612b5a2f7ec143`;

fs.writeFileSync(path.join(process.cwd(), '.env.local'), content.trim(), 'utf8');
console.log('.env.local has been written successfully.');
