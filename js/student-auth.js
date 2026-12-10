"use strict";

(function () {

  const API_BASE = (function () {
    const host = window.location.hostname;
    const isLocal =
      host === "localhost" ||
      host === "127.0.0.1" ||
      host === "0.0.0.0" ||
      host === "" ||
      host.endsWith(".local");
    return isLocal
      ? "http://localhost:8787/api"
      : "https://preparekora-api.yadavsubba2003.workers.dev/api";
  })();

  const PK_STUDENT = {
    user: null,
    profile: null,
    ready: null
  };

  window.PK_STUDENT = PK_STUDENT;

  function isLoggedIn() {
    return !!(PK_STUDENT.user);
  }

  async function apiFetch(path, opts) {
    opts = opts || {};
    const headers = Object.assign({ "Accept": "application/json" }, opts.headers || {});
    if (opts.body && !headers["Content-Type"]) headers["Content-Type"] = "application/json";

    if (PK_STUDENT.user && typeof PK_STUDENT.user.getIdToken === "function") {
      try {
        const token = await PK_STUDENT.user.getIdToken();
        if (token) headers["Authorization"] = "Bearer " + token;
      } catch (e) {}
    }

    const res = await fetch(API_BASE + path, {
      method: opts.method || "GET",
      headers: headers,
      body: opts.body
    });

    let data = null;
    try { data = await res.json(); } catch (e) {}
    if (!res.ok) {
      const err = new Error((data && data.error) || ("HTTP " + res.status));
      err.status = res.status;
      throw err;
    }
    return data;
  }

  async function loadProfile() {
    try {
      const data = await apiFetch("/students/me");
      if (data && data.profile) {
        PK_STUDENT.profile = data.profile;
      }
    } catch (e) {}
  }

  function notifyAuthChanged() {
    try {
      document.dispatchEvent(new CustomEvent("pk:student-auth-changed", {
        detail: { loggedIn: isLoggedIn(), profile: PK_STUDENT.profile }
      }));
    } catch (e) {}
  }

  async function onAuthStateChanged(user) {
    PK_STUDENT.user = user || null;
    if (user) {
      await loadProfile();
    } else {
      PK_STUDENT.profile = null;
    }
    notifyAuthChanged();
    updateHeaderAuthUI();
  }

  function updateHeaderAuthUI() {
    const signInBtn = document.getElementById("signInBtn");
    if (!signInBtn) return;

    if (isLoggedIn()) {
      const name = (PK_STUDENT.profile && PK_STUDENT.profile.name) ||
                   (PK_STUDENT.user && PK_STUDENT.user.displayName) ||
                   (PK_STUDENT.user && PK_STUDENT.user.email) ||
                   "Account";
      signInBtn.textContent = name.split(" ")[0];
      signInBtn.href = "dashboard.html";
      signInBtn.classList.remove("cta");
      signInBtn.classList.add("more");
    } else {
      signInBtn.textContent = "Sign in";
      signInBtn.href = "#login";
      signInBtn.classList.add("cta");
      signInBtn.classList.remove("more");
    }
  }

  async function login(email, password) {
    await window.PK_FIREBASE.ready;
    const auth = window.PK_FIREBASE.auth;
    return auth.signInWithEmailAndPassword(email, password);
  }

  async function signup(email, password, name, whatsapp) {
    await window.PK_FIREBASE.ready;
    const auth = window.PK_FIREBASE.auth;
    const cred = await auth.createUserWithEmailAndPassword(email, password);
    if (cred.user && name) {
      try { await cred.user.updateProfile({ displayName: name }); } catch (e) {}
    }
    return cred;
  }

  async function loginWithGoogle() {
    await window.PK_FIREBASE.ready;
    const auth = window.PK_FIREBASE.auth;
    const provider = new window.firebase.auth.GoogleAuthProvider();
    return auth.signInWithPopup(provider);
  }

  async function logout() {
    await window.PK_FIREBASE.ready;
    const auth = window.PK_FIREBASE.auth;
    return auth.signOut();
  }

  PK_STUDENT.login = login;
  PK_STUDENT.signup = signup;
  PK_STUDENT.loginWithGoogle = loginWithGoogle;
  PK_STUDENT.logout = logout;
  PK_STUDENT.isLoggedIn = isLoggedIn;
  PK_STUDENT.apiFetch = apiFetch;

  PK_STUDENT.ready = (async function () {
    try {
      await window.PK_FIREBASE.ready;
      const auth = window.PK_FIREBASE.auth;
      auth.onAuthStateChanged(onAuthStateChanged);
    } catch (e) {
      notifyAuthChanged();
    }
  })();

})();
