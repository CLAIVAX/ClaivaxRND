import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyDFVHFNaRUPNz9Mlc-e4iiyNbrtd-lqiac",
    authDomain: "claivaxrnd.firebaseapp.com",
    projectId: "claivaxrnd",
    storageBucket: "claivaxrnd.firebasestorage.app",
    messagingSenderId: "1056365354695",
    appId: "1:1056365354695:web:8a71031b5489bbf5d668e2",
    measurementId: "G-4ZFYJ7BZPE"
};

// Initialize Firebase for RND
const app = initializeApp(firebaseConfig, "rndApp"); // Name it 'rndApp' to avoid conflicts
export const db = getFirestore(app);
