import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
import { getFirestore, doc, setDoc, getDoc, updateDoc, serverTimestamp, increment } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyCZs_4wJOVQ1oVLOnDROgzDIRxla4DRieQ",
    authDomain: "customlinkgue.firebaseapp.com",
    projectId: "customlinkgue",
    storageBucket: "customlinkgue.firebasestorage.app",
    messagingSenderId: "142616518804",
    appId: "1:142616518804:web:246972e17c8164a8b71481"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

async function shortenUrl() {
    const longUrl = document.getElementById('longUrl').value;
    if (!longUrl) return;

    const shortCode = Math.random().toString(36).substring(2, 8);
    await setDoc(doc(db, 'urls', shortCode), {
        longUrl: longUrl,
        createdAt: serverTimestamp()
    });

    const shortUrl = `${window.location.origin}/${shortCode}`;
    document.getElementById('shortUrlLink').href = shortUrl;
    document.getElementById('shortUrlLink').textContent = shortUrl;
    document.getElementById('result').style.display = 'block';
}

function copyToClipboard() {
    navigator.clipboard.writeText(document.getElementById('shortUrlLink').textContent);
}

window.shortenUrl = shortenUrl;
window.copyToClipboard = copyToClipboard;