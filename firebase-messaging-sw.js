importScripts("https://www.gstatic.com/firebasejs/13.5.1/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/13.5.1/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyARPnerUGL2l0bf59tMX2SlcYOzGTaKd68",
  authDomain: "student-buddy-4c2f4.firebaseapp.com",
  projectId: "student-buddy-4c2f4",
  storageBucket: "student-buddy-4c2f4.firebasestorage.app",
  messagingSenderId: "997635082004",
  appId: "1:997635082004:web:33e65fa39bec289e2de401"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const title = payload.notification?.title || "Student Buddy";
  const options = {
    body: payload.notification?.body || "Time to study!",
    icon: "./launchericon-192x192.png"
  };

  self.registration.showNotification(title, options);
});
