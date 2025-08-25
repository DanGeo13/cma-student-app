// Optional: web push notifications (needs VAPID key + FCM)
importScripts("https://www.gstatic.com/firebasejs/10.12.4/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.12.4/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: self.env_apiKey, // not used in sw; keep for reference
  // you can inline keys here if desired; web keys are public by design
});

const messaging = firebase.messaging();
// Customise notification handling if needed
