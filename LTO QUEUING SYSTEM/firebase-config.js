// =========================================================
// FILE 1/3: firebase-config.js
// Description: Centralized configuration file for Firebase
// =========================================================

// NOTE: Please replace these placeholder values with your actual Firebase project configuration.
const localFirebaseConfig = {
    apiKey: "AIzaSyDE3s-EP0rRjtOoPTNSrrgA6khBzuI-XSo",
    authDomain: "queuing-system-4fb81.firebaseapp.com",
    databaseURL: "https://queuing-system-4fb81-default-rtdb.firebaseio.com",
    projectId: "queuing-system-4fb81",
    storageBucket: "queuing-system-4fb81.firebasestorage.app",
    messagingSenderId: "457137738517",
    appId: "1:457137738517:web:7ac4486e4a40bc0742cf1c",
    measurementId: "G-7TTJH5XETB"
};
const appId = 'default-app-id'; // This is used in the Firestore path

// Export the config so both HTML files can import it
export { localFirebaseConfig as firebaseConfig, appId };