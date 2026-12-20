const ADMIN_FIREBASE_CONFIG = {
  apiKey: "AIzaSyCN_FTvYGnk0dF-2RSjsiJbS8Kyb-SI7qY",
  authDomain: "ielts-mock-portal-30e72.firebaseapp.com",
  projectId: "ielts-mock-portal-30e72",
  storageBucket: "ielts-mock-portal-30e72.firebasestorage.app",
  messagingSenderId: "808485604528",
  appId: "1:808485604528:web:9867f3dc1ee4363b573f75"
};

if (!firebase.apps.length) {
  firebase.initializeApp(ADMIN_FIREBASE_CONFIG);
}
const db = firebase.firestore();
const ADMIN_PIN = "1234";
const ADMIN_AUTH_KEY = "hs_admin_unlocked";

function initAdminAuth(onUnlocked) {
  if (sessionStorage.getItem(ADMIN_AUTH_KEY) === "1") {
    document.getElementById("auth-gate").style.display = "none";
    document.getElementById("dashboard-view").style.display = "block";
    onUnlocked();
  }
}

function verifyPin(onUnlocked) {
  const pin = document.getElementById("admin-pin").value;
  if (pin === ADMIN_PIN) {
    sessionStorage.setItem(ADMIN_AUTH_KEY, "1");
    document.getElementById("auth-gate").style.display = "none";
    document.getElementById("dashboard-view").style.display = "block";
    onUnlocked();
  } else {
    alert("Incorrect PIN code.");
  }
}

function getListeningBand(raw) {
  if (typeof raw !== "number") return null;
  if (raw >= 39) return 9.0; if (raw >= 37) return 8.5; if (raw >= 35) return 8.0;
  if (raw >= 32) return 7.5; if (raw >= 30) return 7.0; if (raw >= 26) return 6.5;
  if (raw >= 23) return 6.0; if (raw >= 18) return 5.5; if (raw >= 16) return 5.0;
  if (raw >= 13) return 4.5; if (raw >= 10) return 4.0; if (raw >= 8)  return 3.5;
  if (raw >= 6)  return 3.0; if (raw >= 4)  return 2.5; if (raw >= 2)  return 2.0;
  if (raw === 1) return 1.5; return 0.0;
}

function getReadingBand(raw) {
  if (typeof raw !== "number") return null;
  if (raw >= 39) return 9.0; if (raw >= 37) return 8.5; if (raw >= 35) return 8.0;
  if (raw >= 33) return 7.5; if (raw >= 30) return 7.0; if (raw >= 27) return 6.5;
  if (raw >= 23) return 6.0; if (raw >= 19) return 5.5; if (raw >= 15) return 5.0;
  if (raw >= 13) return 4.5; if (raw >= 10) return 4.0; if (raw >= 8)  return 3.5;
  if (raw >= 6)  return 3.0; if (raw >= 4)  return 2.5; if (raw >= 2)  return 2.0;
  if (raw === 1) return 1.5; return 0.0;
}

function attachViolationAlerts() {
  const alertsBox = document.createElement("div");
  alertsBox.style.cssText = "position:fixed;bottom:20px;right:20px;width:340px;max-height:80vh;overflow-y:auto;z-index:99999;display:flex;flex-direction:column;gap:10px;";
  document.body.appendChild(alertsBox);
  const pageLoadTime = Date.now();

  db.collection("violations").where("timestamp", ">", pageLoadTime).onSnapshot(snap => {
    snap.docChanges().forEach(ch => {
      if (ch.type !== "added") return;
      const d = ch.doc.data();
      const card = document.createElement("div");
      card.style.cssText = "background:#fee2e2;border-left:5px solid #dc2626;color:#7f1d1d;padding:12px 14px;border-radius:8px;position:relative;box-shadow:0 4px 12px rgba(0,0,0,0.15);";
      card.innerHTML = `<div style="font-weight:bold;">⚠️ ${d.student || "Candidate"}</div><div style="font-size:13px;">${d.reason || ""}</div><div style="font-size:11px;opacity:0.8;">${d.time || ""}</div><button onclick="this.parentElement.remove()" style="position:absolute;top:6px;right:8px;background:none;border:none;font-weight:bold;cursor:pointer;">✕</button>`;
      alertsBox.prepend(card);
    });
  });
}
