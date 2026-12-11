"use strict";

(function () {

  if (document.getElementById("loginScreen")) return;

  let modalMounted = false;
  let modalReady = false;

  /* ---------- mount modal HTML ---------- */

  function mountModal() {
    if (modalMounted) return;
    modalMounted = true;

    const overlay = document.createElement("div");
    overlay.className = "modal-overlay";
    overlay.id = "studentLoginOverlay";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-labelledby", "studentLoginTitle");
    overlay.setAttribute("aria-hidden", "true");

    overlay.innerHTML =
      '<div class="auth-modal-wrap">' +
        '<div class="modal auth-modal">' +
          '<button class="auth-modal-close" id="studentLoginClose" type="button" aria-label="Close">' +
            '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12"/><path d="M18 6 6 18"/></svg>' +
          '</button>' +
          '<h2 id="studentLoginTitle">Welcome back</h2>' +
          '<p class="auth-modal-sub" id="studentLoginSub">Sign in to take tests and track your progress.</p>' +

          '<button class="btn-google" id="studentGoogleBtn" type="button">' +
            '<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
              '<path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3c-1.6 4.6-6 8-11.3 8-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 8 3l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.3-.4-3.5z"/>' +
              '<path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 8 3l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/>' +
              '<path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2c-2 1.5-4.6 2.4-7.2 2.4-5.3 0-9.7-3.4-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/>' +
              '<path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.1-4.1 5.5l6.2 5.2c-.4.4 6.6-4.8 6.6-14.7 0-1.3-.1-2.3-.4-3.5z"/>' +
            '</svg>' +
            'Continue with Google' +
          '</button>' +

          '<div class="auth-divider">or</div>' +

          '<div class="auth-tabs" role="tablist">' +
            '<button class="auth-tab is-active" data-mode="signin" type="button" role="tab" aria-selected="true">Sign in</button>' +
            '<button class="auth-tab" data-mode="signup" type="button" role="tab" aria-selected="false">Create account</button>' +
          '</div>' +

          '<div class="auth-form-area">' +

            '<form id="studentSigninForm" class="auth-form" novalidate>' +
              '<div class="form-field">' +
                '<label class="form-label" for="studentSigninEmail">Email</label>' +
                '<input class="form-input" id="studentSigninEmail" type="email" autocomplete="email" placeholder="you@example.com">' +
              '</div>' +
              '<div class="form-field">' +
                '<label class="form-label" for="studentSigninPassword">Password</label>' +
                '<input class="form-input" id="studentSigninPassword" type="password" autocomplete="current-password" placeholder="••••••••">' +
              '</div>' +
              '<p class="auth-form-error" id="studentSigninError" hidden></p>' +
              '<button class="btn btn-primary btn-block" type="submit">Sign in</button>' +
              '<p class="auth-form-hint"><button type="button" id="studentForgotPassword">Forgot password?</button></p>' +
            '</form>' +

            '<form id="studentSignupForm" class="auth-form is-hidden" novalidate>' +
              '<div class="form-field">' +
                '<label class="form-label" for="studentSignupName">Full name</label>' +
                '<input class="form-input" id="studentSignupName" type="text" autocomplete="name" placeholder="Your name" maxlength="60">' +
              '</div>' +
              '<div class="form-field">' +
                '<label class="form-label" for="studentSignupEmail">Email</label>' +
                '<input class="form-input" id="studentSignupEmail" type="email" autocomplete="email" placeholder="you@example.com">' +
              '</div>' +
              '<div class="form-field">' +
                '<label class="form-label" for="studentSignupPassword">Password</label>' +
                '<input class="form-input" id="studentSignupPassword" type="password" autocomplete="new-password" placeholder="At least 6 characters">' +
              '</div>' +
          '<div class="form-field">' +
            '<label class="form-label" for="studentSignupWhatsApp">WhatsApp number (optional)</label>' +
            '<input class="form-input" id="studentSignupWhatsApp" type="tel" autocomplete="tel" placeholder="10-digit number" maxlength="15" inputmode="numeric">' +
            '<p class="form-hint">Only used if we need to contact you about test issues.</p>' +
          '</div>' +
          '<div class="form-field">' +
            '<label class="form-label" for="studentSignupDob">Date of birth</label>' +
            '<input class="form-input" id="studentSignupDob" type="date">' +
            '<p class="form-hint">You must be 18 or older to create an account.</p>' +
          '</div>' +
          '<div class="form-field" id="studentSignupPrivacyNotice">' +
            '<p class="form-label">Privacy notice / গোপনীয়তা জাননী</p>' +
            '<p class="form-hint">' +
              'We collect your name and email; WhatsApp is optional. Firebase Authentication manages your password. We use account details to provide sign-in, tests, results, test history and support. We also process your test answers, scores and Premium/eBook request details when applicable. Your DOB is checked only to confirm you are 18+ and is not saved in your PrepareKora profile. Firebase/Google and Cloudflare may process data to operate the service. Authorised PrepareKora administrators may access relevant records. We do not use this information for advertising.' +
            '</p>' +
            '<p class="form-hint" style="margin-top:8px;">' +
              'আমি আপোনাৰ নাম আৰু ইমেইল সংগ্ৰহ কৰোঁ; WhatsApp নম্বৰ ঐচ্ছিক। Firebase Authentication-এ আপোনাৰ পাছৱৰ্ড পৰিচালনা কৰে। ছাইন ইন, পৰীক্ষা, ফলাফল, পৰীক্ষাৰ ইতিহাস আৰু সহায় আগবঢ়াবলৈ একাউণ্টৰ তথ্য ব্যৱহাৰ কৰা হয়। আপোনাৰ পৰীক্ষাৰ উত্তৰ, নম্বৰ আৰু প্ৰযোজ্য ক্ষেত্ৰত Premium/eBook অনুৰোধৰ তথ্যও প্ৰক্ৰিয়াকৰণ কৰা হয়। আপোনাৰ জন্মতাৰিখ কেৱল ১৮+ বয়স নিশ্চিত কৰিবলৈ পৰীক্ষা কৰা হয় আৰু PrepareKora profile-ত সংৰক্ষণ কৰা নহয়। সেৱা চলাবলৈ Firebase/Google আৰু Cloudflare-এ তথ্য প্ৰক্ৰিয়াকৰণ কৰিব পাৰে। অনুমোদিত PrepareKora প্ৰশাসকে প্ৰাসংগিক তথ্য চাব পাৰে। এই তথ্য বিজ্ঞাপনৰ বাবে ব্যৱহাৰ কৰা নহয়।' +
            '</p>' +
            '<p class="form-hint" style="margin-top:8px;">' +
              '<a href="privacy.html" target="_blank" rel="noopener">Read full Privacy Notice</a> · ' +
              '<a href="terms.html" target="_blank" rel="noopener">Read Terms of Service</a>' +
            '</p>' +
          '</div>' +
          '<label style="display:flex;align-items:flex-start;gap:10px;margin:8px 0 10px;cursor:pointer;">' +
            '<input type="checkbox" id="studentSignupPrivacyConsent" style="width:18px;height:18px;margin-top:2px;flex-shrink:0;">' +
            '<span style="font-size:12px;line-height:1.5;">I have read the Privacy Notice and consent to the use of my information for the purposes explained above.</span>' +
          '</label>' +
          '<label style="display:flex;align-items:flex-start;gap:10px;margin:8px 0 10px;cursor:pointer;">' +
            '<input type="checkbox" id="studentSignupTermsConsent" style="width:18px;height:18px;margin-top:2px;flex-shrink:0;">' +
            '<span style="font-size:12px;line-height:1.5;">I agree to the Terms of Service.</span>' +
          '</label>' +
          '<label style="display:flex;align-items:flex-start;gap:10px;margin:8px 0 14px;cursor:pointer;">' +
            '<input type="checkbox" id="studentSignupAgeConsent" style="width:18px;height:18px;margin-top:2px;flex-shrink:0;">' +
            '<span style="font-size:12px;line-height:1.5;">I declare that I am 18 years or older.</span>' +
          '</label>' +
              '<p class="auth-form-error" id="studentSignupError" hidden></p>' +
              '<button class="btn btn-primary btn-block" type="submit">Create account</button>' +
              '<p class="auth-form-hint">By creating an account you agree to our <a href="terms.html">Terms</a> and <a href="privacy.html">Privacy</a>.</p>' +
            '</form>' +

            '<form id="studentConsentForm" class="auth-form is-hidden" novalidate>' +
              '<div class="form-field" id="studentExistingPrivacyNotice">' +
                '<p class="form-label">Privacy notice / গোপনীয়তা জাননী</p>' +
                '<p class="form-hint">' +
                  'We collect your name and email; WhatsApp is optional. Firebase Authentication manages your password. We use account details to provide sign-in, tests, results, test history and support. We also process your test answers, scores and Premium/eBook request details when applicable. Your DOB is checked only to confirm you are 18+ and is not saved in your PrepareKora profile. Firebase/Google and Cloudflare may process data to operate the service. Authorised PrepareKora administrators may access relevant records. We do not use this information for advertising.' +
                '</p>' +
                '<p class="form-hint" style="margin-top:8px;">' +
                  'আমি আপোনাৰ নাম আৰু ইমেইল সংগ্ৰহ কৰোঁ; WhatsApp নম্বৰ ঐচ্ছিক। Firebase Authentication-এ আপোনাৰ পাছৱৰ্ড পৰিচালনা কৰে। ছাইন ইন, পৰীক্ষা, ফলাফল, পৰীক্ষাৰ ইতিহাস আৰু সহায় আগবঢ়াবলৈ একাউণ্টৰ তথ্য ব্যৱহাৰ কৰা হয়। আপোনাৰ পৰীক্ষাৰ উত্তৰ, নম্বৰ আৰু প্ৰযোজ্য ক্ষেত্ৰত Premium/eBook অনুৰোধৰ তথ্যও প্ৰক্ৰিয়াকৰণ কৰা হয়। আপোনাৰ জন্মতাৰিখ কেৱল ১৮+ বয়স নিশ্চিত কৰিবলৈ পৰীক্ষা কৰা হয় আৰু PrepareKora profile-ত সংৰক্ষণ কৰা নহয়। সেৱা চলাবলৈ Firebase/Google আৰু Cloudflare-এ তথ্য প্ৰক্ৰিয়াকৰণ কৰিব পাৰে। অনুমোদিত PrepareKora প্ৰশাসকে প্ৰাসংগিক তথ্য চাব পাৰে। এই তথ্য বিজ্ঞাপনৰ বাবে ব্যৱহাৰ কৰা নহয়।' +
                '</p>' +
                '<p class="form-hint" style="margin-top:8px;">' +
                  '<a href="privacy.html" target="_blank" rel="noopener">Read full Privacy Notice</a> · ' +
                  '<a href="terms.html" target="_blank" rel="noopener">Read Terms of Service</a>' +
                '</p>' +
              '</div>' +
              '<label style="display:flex;align-items:flex-start;gap:10px;margin:8px 0 10px;cursor:pointer;">' +
                '<input type="checkbox" id="studentExistingPrivacyConsent" style="width:18px;height:18px;margin-top:2px;flex-shrink:0;">' +
                '<span style="font-size:12px;line-height:1.5;">I consent to the processing of my personal data for the purposes explained in the Privacy Notice.</span>' +
              '</label>' +
              '<label style="display:flex;align-items:flex-start;gap:10px;margin:8px 0 14px;cursor:pointer;">' +
                '<input type="checkbox" id="studentExistingTermsConsent" style="width:18px;height:18px;margin-top:2px;flex-shrink:0;">' +
                '<span style="font-size:12px;line-height:1.5;">I agree to the Terms of Service.</span>' +
              '</label>' +
              '<p class="auth-form-error" id="studentConsentError" hidden></p>' +
              '<button class="btn btn-primary btn-block" type="submit">Accept and continue</button>' +
            '</form>' +

          '</div>' +

        '</div>' +
      '</div>';

    document.body.appendChild(overlay);

    try {
      const dobEl = document.getElementById("studentSignupDob");
      if (dobEl) dobEl.max = new Date().toISOString().slice(0, 10);
    } catch (e) {}
  }

  /* ---------- open / close ---------- */

  let currentMode = "signin";
  let modeTimeoutId = null;

  function openModal(mode) {
    mountModal();
    wire();
    const overlay = document.getElementById("studentLoginOverlay");
    if (!overlay) return;
    applyModeSync(mode || "signin");
    clearErrors();
    overlay.classList.add("open");
    overlay.setAttribute("aria-hidden", "false");
    setTimeout(function () {
      const el = mode === "signup" ? document.getElementById("studentSignupName") : document.getElementById("studentSigninEmail");
      if (el) el.focus();
    }, 60);
  }

  function closeModal() {
    const overlay = document.getElementById("studentLoginOverlay");
    if (!overlay) return;
    const focused = document.activeElement;
    if (focused && overlay.contains(focused) && typeof focused.blur === "function") {
      focused.blur();
    }
    overlay.classList.remove("open");
    overlay.setAttribute("aria-hidden", "true");
    clearErrors();
    setLoading(false);
  }
/* ---------- mode switching ---------- */

function applyModeSync(mode) {
  mode = ["signin", "signup", "consent"].includes(mode)
    ? mode
    : "signin";

  currentMode = mode;

  const signinForm = document.getElementById("studentSigninForm");
  const signupForm = document.getElementById("studentSignupForm");
  const consentForm = document.getElementById("studentConsentForm");
  const title = document.getElementById("studentLoginTitle");
  const sub = document.getElementById("studentLoginSub");
  const googleBtn = document.getElementById("studentGoogleBtn");
  const divider = document.querySelector("#studentLoginOverlay .auth-divider");
  const tabs = document.querySelector("#studentLoginOverlay .auth-tabs");

  if (!signinForm || !signupForm || !consentForm) return;

  const isConsent = mode === "consent";

  signinForm.classList.toggle("is-hidden", mode !== "signin");
  signupForm.classList.toggle("is-hidden", mode !== "signup");
  consentForm.classList.toggle("is-hidden", !isConsent);

  [googleBtn, divider, tabs].forEach(function (el) {
    if (el) el.classList.toggle("is-hidden", isConsent);
  });

  document.querySelectorAll("#studentLoginOverlay .auth-tab").forEach(function (t) {
    const active = t.dataset.mode === mode;
    t.classList.toggle("is-active", active);
    t.setAttribute("aria-selected", String(active));
  });

  if (title) {
    title.textContent = isConsent
      ? "Review and accept"
      : mode === "signup" ? "Create your account" : "Welcome back";
    title.style.opacity = "1";
  }

  if (sub) {
    sub.textContent = isConsent
      ? "Please review the updated Privacy Notice and Terms to continue using your account."
      : mode === "signup"
        ? "Free forever. No credit card required."
        : "Sign in to take tests and track your progress.";
    sub.style.opacity = "1";
  }
}

function setMode(mode) {
  if (!["signin", "signup", "consent"].includes(mode)) return;
  if (mode === currentMode) return;

  currentMode = mode;

  const signinForm = document.getElementById("studentSigninForm");
  const signupForm = document.getElementById("studentSignupForm");
  const consentForm = document.getElementById("studentConsentForm");
  const title = document.getElementById("studentLoginTitle");
  const sub = document.getElementById("studentLoginSub");
  const googleBtn = document.getElementById("studentGoogleBtn");
  const divider = document.querySelector("#studentLoginOverlay .auth-divider");
  const tabs = document.querySelector("#studentLoginOverlay .auth-tabs");

  if (!signinForm || !signupForm || !consentForm) return;

  const isConsent = mode === "consent";

  if (modeTimeoutId) {
    clearTimeout(modeTimeoutId);
    modeTimeoutId = null;
  }

  if (title) title.style.opacity = "0";
  if (sub) sub.style.opacity = "0";

  signinForm.classList.toggle("is-hidden", mode !== "signin");
  signupForm.classList.toggle("is-hidden", mode !== "signup");
  consentForm.classList.toggle("is-hidden", !isConsent);

  [googleBtn, divider, tabs].forEach(function (el) {
    if (el) el.classList.toggle("is-hidden", isConsent);
  });

  document.querySelectorAll("#studentLoginOverlay .auth-tab").forEach(function (t) {
    const active = t.dataset.mode === mode;
    t.classList.toggle("is-active", active);
    t.setAttribute("aria-selected", String(active));
  });

  clearErrors();

  modeTimeoutId = setTimeout(function () {
    modeTimeoutId = null;

    if (title) {
      title.textContent = isConsent
        ? "Review and accept"
        : mode === "signup" ? "Create your account" : "Welcome back";
      title.style.opacity = "1";
    }

    if (sub) {
      sub.textContent = isConsent
        ? "Please review the updated Privacy Notice and Terms to continue using your account."
        : mode === "signup"
          ? "Free forever. No credit card required."
          : "Sign in to take tests and track your progress.";
      sub.style.opacity = "1";
    }
  }, 150);
}

  function setMode(mode) {
    if (mode === currentMode) return;
    currentMode = mode;

    const signinForm = document.getElementById("studentSigninForm");
    const signupForm = document.getElementById("studentSignupForm");
    const title = document.getElementById("studentLoginTitle");
    const sub = document.getElementById("studentLoginSub");
    if (!signinForm || !signupForm) return;

    document.querySelectorAll("#studentLoginOverlay .auth-tab").forEach(function (t) {
      const active = t.dataset.mode === mode;
      t.classList.toggle("is-active", active);
      t.setAttribute("aria-selected", String(active));
    });

    if (modeTimeoutId) { clearTimeout(modeTimeoutId); modeTimeoutId = null; }

    if (title) title.style.opacity = "0";
    if (sub) sub.style.opacity = "0";

    if (mode === "signup") {
      signinForm.classList.add("is-hidden");
      signupForm.classList.remove("is-hidden");
    } else {
      signupForm.classList.add("is-hidden");
      signinForm.classList.remove("is-hidden");
    }
    clearErrors();

    modeTimeoutId = setTimeout(function () {
      modeTimeoutId = null;
      if (title) title.textContent = mode === "signup" ? "Create your account" : "Welcome back";
      if (sub) sub.textContent = mode === "signup" ? "Free forever. No credit card required." : "Sign in to take tests and track your progress.";
      if (title) title.style.opacity = "1";
      if (sub) sub.style.opacity = "1";
    }, 150);
  }

function clearErrors() {
  [
    "studentSigninError",
    "studentSignupError",
    "studentConsentError"
  ].forEach(function (id) {
    const el = document.getElementById(id);
    if (el) {
      el.textContent = "";
      el.hidden = true;
    }
  });
}

  function setLoading(loading) {
    const buttons = document.querySelectorAll("#studentLoginOverlay button[type='submit'], #studentGoogleBtn");
    buttons.forEach(function (b) { b.disabled = !!loading; });
  }

function showError(which, msg) {
  const ids = {
    signup: "studentSignupError",
    consent: "studentConsentError",
    signin: "studentSigninError"
  };

  const el = document.getElementById(ids[which] || ids.signin);
  if (!el) return;

  el.textContent = msg;
  el.hidden = false;
}

  /* ---------- handlers ---------- */

  function handleGoogle() {
    clearErrors();

    const signupMode = currentMode === "signup";
    let signupData = null;

    if (signupMode) {
      const nameEl = document.getElementById("studentSignupName");
      const waEl = document.getElementById("studentSignupWhatsApp");
      const dobEl = document.getElementById("studentSignupDob");
      const privacyEl = document.getElementById("studentSignupPrivacyConsent");
      const termsEl = document.getElementById("studentSignupTermsConsent");
      const ageEl = document.getElementById("studentSignupAgeConsent");

      const name = nameEl.value.trim();
      const wa = waEl.value.replace(/[\s-]/g, "");
      const dob = dobEl ? dobEl.value : "";

      if (name.length < 2) {
        showError("signup", "Please enter your name");
        nameEl.focus();
        return;
      }

      if (wa && !/^[0-9]{10,15}$/.test(wa)) {
        showError("signup", "Enter a valid WhatsApp number");
        waEl.focus();
        return;
      }

      if (!dob) {
        showError("signup", "Enter your date of birth");
        if (dobEl) dobEl.focus();
        return;
      }

      if (!privacyEl || !privacyEl.checked) {
        showError("signup", "Please read and accept the Privacy Notice");
        if (privacyEl) privacyEl.focus();
        return;
      }

      if (!termsEl || !termsEl.checked) {
        showError("signup", "You must agree to the Terms of Service");
        if (termsEl) termsEl.focus();
        return;
      }

      if (!ageEl || !ageEl.checked) {
        showError("signup", "You must declare that you are 18 or older");
        if (ageEl) ageEl.focus();
        return;
      }

      const parts = dob.split("-").map(Number);
      const birthDate = new Date(Date.UTC(
        parts[0],
        parts[1] - 1,
        parts[2]
      ));

      if (
        !/^\d{4}-\d{2}-\d{2}$/.test(dob) ||
        !Number.isFinite(birthDate.getTime()) ||
        birthDate.getUTCFullYear() !== parts[0] ||
        birthDate.getUTCMonth() !== parts[1] - 1 ||
        birthDate.getUTCDate() !== parts[2]
      ) {
        showError("signup", "Enter a valid date of birth");
        if (dobEl) dobEl.focus();
        return;
      }

      const today = new Date();
      let age = today.getUTCFullYear() - birthDate.getUTCFullYear();
      const monthDifference =
        today.getUTCMonth() - birthDate.getUTCMonth();

      if (
        monthDifference < 0 ||
        (monthDifference === 0 &&
          today.getUTCDate() < birthDate.getUTCDate())
      ) {
        age--;
      }

      if (
        birthDate.getTime() >= Date.UTC(
          today.getUTCFullYear(),
          today.getUTCMonth(),
          today.getUTCDate()
        ) ||
        age < 18 ||
        age > 100
      ) {
        showError(
          "signup",
          age < 18
            ? "You must be 18 or older to create an account"
            : "Enter a valid date of birth"
        );
        if (dobEl) dobEl.focus();
        return;
      }

      signupData = { name: name, whatsapp: wa, dob: dob };
    }

    setLoading(true);

    window.PK_STUDENT.loginWithGoogle()
      .then(function (result) {
        const user = result && result.user
          ? result.user
          : window.PK_FIREBASE.auth.currentUser;

        if (!user) {
          throw new Error("Google sign-in did not return a user.");
        }

        const additionalInfo = result && result.additionalUserInfo;
        const newUser = !!(
          additionalInfo && additionalInfo.isNewUser === true
        );

        if (!signupMode && newUser) {
          return Promise.resolve(
            typeof user.delete === "function" ? user.delete() : null
          ).catch(function () {
            // Do not continue as a normal sign-in.
          }).then(function () {
            setMode("signup");
            showError(
              "signup",
              "This is a new Google account. Review the Privacy Notice, agree to the Terms, complete the 18+ declaration, then continue with Google."
            );
          });
        }

        if (!signupMode) {
          closeModal();
          return;
        }

        return user.getIdToken().then(function (token) {
          function postJSON(path, payload, label) {
            return fetch(
              "https://preparekora-api.yadavsubba2003.workers.dev/api" + path,
              {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                  Authorization: "Bearer " + token
                },
                body: JSON.stringify(payload)
              }
            ).then(function (res) {
              return res.json().catch(function () {
                return null;
              }).then(function (data) {
                if (!res.ok) {
                  throw new Error(
                    (data && data.error) ||
                    (label + " failed: HTTP " + res.status)
                  );
                }
                return data;
              });
            });
          }

          return postJSON(
            "/age/submit",
            {
              dateOfBirth: signupData.dob,
              ageConsent: true,
              method: "self_declared"
            },
            "Age declaration"
          ).then(function () {
            return postJSON(
              "/students/me/privacy-consent",
              {
                privacyConsent: true,
                termsAccepted: true,
                noticeVersion: "2026-11-29-v1",
                termsVersion: "2026-11-29-v1",
                language:
                  window.PK && window.PK.lang === "as" ? "as" : "en",
                name: signupData.name,
                whatsapp: signupData.whatsapp
              },
              "Privacy consent"
            );
          }).then(function () {
            closeModal();
            document.dispatchEvent(new CustomEvent("pk:age-verified"));
            document.dispatchEvent(new CustomEvent("pk:privacy-consent-saved"));
          });
        });
      })
      .catch(function (err) {
        const code = (err && err.code) || "";
        const which = currentMode === "signup" ? "signup" : "signin";

        if (
          code === "auth/popup-closed-by-user" ||
          code === "auth/cancelled-popup-request"
        ) {
          return;
        }

        if (code === "auth/popup-blocked") {
          showError(which, "Popup blocked. Please allow popups and try again.");
        } else {
          showError(
            which,
            (err && err.message) || "Google sign-in failed"
          );
        }
      })
      .finally(function () {
        setLoading(false);
      });
  }

  function handleSignin(e) {
    e.preventDefault();
    clearErrors();
    const emailEl = document.getElementById("studentSigninEmail");
    const passEl = document.getElementById("studentSigninPassword");
    const email = emailEl.value.trim();
    const password = passEl.value;

    if (!email) { showError("signin", "Enter your email"); emailEl.focus(); return; }
    if (!password) { showError("signin", "Enter your password"); passEl.focus(); return; }

    setLoading(true);
    window.PK_STUDENT.login(email, password)
      .then(function () { closeModal(); })
      .catch(function (err) {
        const code = (err && err.code) || "";
        if (code === "auth/user-not-found" || code === "auth/wrong-password" || code === "auth/invalid-credential" || code === "auth/invalid-login-credentials") {
          showError("signin", "Invalid email or password");
        } else if (code === "auth/too-many-requests") {
          showError("signin", "Too many attempts. Try again later.");
        } else {
          showError("signin", (err && err.message) || "Sign-in failed");
        }
      })
      .finally(function () { setLoading(false); });
  }

  function handleSignup(e) {
    e.preventDefault();
    clearErrors();

    const nameEl = document.getElementById("studentSignupName");
    const emailEl = document.getElementById("studentSignupEmail");
    const passEl = document.getElementById("studentSignupPassword");
    const waEl = document.getElementById("studentSignupWhatsApp");
    const dobEl = document.getElementById("studentSignupDob");
    const privacyEl = document.getElementById("studentSignupPrivacyConsent");
    const termsEl = document.getElementById("studentSignupTermsConsent");
    const ageEl = document.getElementById("studentSignupAgeConsent");

    const name = nameEl.value.trim();
    const email = emailEl.value.trim();
    const password = passEl.value;
    const wa = waEl.value.replace(/[\s-]/g, "");
    const dob = dobEl ? dobEl.value : "";

    if (name.length < 2) {
      showError("signup", "Please enter your name");
      nameEl.focus();
      return;
    }

    if (!email) {
      showError("signup", "Enter your email");
      emailEl.focus();
      return;
    }

    if (password.length < 6) {
      showError("signup", "Password must be at least 6 characters");
      passEl.focus();
      return;
    }

    if (wa.length > 0 && !/^[0-9]{10,15}$/.test(wa)) {
      showError("signup", "Enter a valid WhatsApp number");
      waEl.focus();
      return;
    }

    if (!dob) {
      showError("signup", "Enter your date of birth");
      if (dobEl) dobEl.focus();
      return;
    }

    if (!privacyEl || !privacyEl.checked) {
      showError("signup", "Please read and accept the Privacy Notice");
      if (privacyEl) privacyEl.focus();
      return;
    }

    if (!termsEl || !termsEl.checked) {
      showError("signup", "You must agree to the Terms of Service");
      if (termsEl) termsEl.focus();
      return;
    }

    if (!ageEl || !ageEl.checked) {
      showError("signup", "You must declare that you are 18 or older");
      if (ageEl) ageEl.focus();
      return;
    }

    // Validate the date and calculate age before creating the account.
    const dobParts = dob.split("-").map(Number);
    const birthDate = new Date(Date.UTC(
      dobParts[0],
      dobParts[1] - 1,
      dobParts[2]
    ));

    if (
      !/^\d{4}-\d{2}-\d{2}$/.test(dob) ||
      !Number.isFinite(birthDate.getTime()) ||
      birthDate.getUTCFullYear() !== dobParts[0] ||
      birthDate.getUTCMonth() !== dobParts[1] - 1 ||
      birthDate.getUTCDate() !== dobParts[2]
    ) {
      showError("signup", "Enter a valid date of birth");
      if (dobEl) dobEl.focus();
      return;
    }

    const today = new Date();
    let age = today.getUTCFullYear() - birthDate.getUTCFullYear();
    const monthDifference =
      today.getUTCMonth() - birthDate.getUTCMonth();

    if (
      monthDifference < 0 ||
      (monthDifference === 0 &&
        today.getUTCDate() < birthDate.getUTCDate())
    ) {
      age--;
    }

    if (birthDate.getTime() >= Date.UTC(
      today.getUTCFullYear(),
      today.getUTCMonth(),
      today.getUTCDate()
    )) {
      showError("signup", "Date of birth must be in the past");
      if (dobEl) dobEl.focus();
      return;
    }

    if (age < 18) {
      showError("signup", "You must be 18 or older to create an account");
      if (dobEl) dobEl.focus();
      return;
    }

    if (age > 100) {
      showError("signup", "Invalid date of birth");
      if (dobEl) dobEl.focus();
      return;
    }

    setLoading(true);

    window.PK_STUDENT.signup(email, password, name, wa)
      .then(function (cred) {
        if (!cred || !cred.user) {
          throw new Error("Account creation failed. Please try again.");
        }

        return cred.user.getIdToken().then(function (token) {
          function postJSON(path, payload, errorLabel) {
            return fetch(
              "https://preparekora-api.yadavsubba2003.workers.dev/api" + path,
              {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                  Authorization: "Bearer " + token
                },
                body: JSON.stringify(payload)
              }
            ).then(function (res) {
              return res.json().catch(function () {
                return null;
              }).then(function (data) {
                if (!res.ok) {
                  throw new Error(
                    (data && data.error) ||
                    (errorLabel + " failed: HTTP " + res.status)
                  );
                }
                return data;
              });
            });
          }

          // First save the server-validated adult declaration.
          return postJSON(
            "/age/submit",
            {
              dateOfBirth: dob,
              ageConsent: true,
              method: "self_declared"
            },
            "Age declaration"
          ).then(function () {
            // Save privacy consent and Terms acceptance separately.
            return postJSON(
              "/students/me/privacy-consent",
              {
                privacyConsent: true,
                termsAccepted: true,
                noticeVersion: "2026-11-29-v1",
                termsVersion: "2026-11-29-v1",
                name: name,
                whatsapp: wa
              },
              "Privacy consent"
            );
          });
        }).then(function () {
          closeModal();
          document.dispatchEvent(new CustomEvent("pk:age-verified"));
          document.dispatchEvent(new CustomEvent("pk:privacy-consent-saved"));
        });
      })
      .catch(function (err) {
        const code = (err && err.code) || "";

        if (code === "auth/email-already-in-use") {
          showError("signup", "An account with this email already exists. Try signing in.");
        } else if (code === "auth/invalid-email") {
          showError("signup", "Invalid email address");
        } else if (code === "auth/weak-password") {
          showError("signup", "Password is too weak");
        } else {
          showError(
            "signup",
            (err && err.message) || "Sign-up failed. Please try again."
          );
        }
      })
      .finally(function () {
        setLoading(false);
      });
  }

  function handleConsent(e) {
  e.preventDefault();
  clearErrors();

  const privacyEl = document.getElementById("studentExistingPrivacyConsent");
  const termsEl = document.getElementById("studentExistingTermsConsent");

  if (!privacyEl || !privacyEl.checked) {
    showError("consent", "Please accept the Privacy Notice to continue.");
    if (privacyEl) privacyEl.focus();
    return;
  }

  if (!termsEl || !termsEl.checked) {
    showError("consent", "Please agree to the Terms of Service.");
    if (termsEl) termsEl.focus();
    return;
  }

  setLoading(true);

  (async function () {
    await window.PK_FIREBASE.ready;

    const auth = window.PK_FIREBASE.auth;
    const user = auth && auth.currentUser;

    if (!user) {
      throw new Error("Your session has expired. Please sign in again.");
    }

    const token = await user.getIdToken(true);
    const profile = window.PK_STUDENT.profile || {};

    const name = String(profile.name || user.displayName || "").trim();
    const whatsapp = String(profile.whatsapp || "").trim();

    const response = await fetch(
      "https://preparekora-api.yadavsubba2003.workers.dev/api/students/me/privacy-consent",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + token
        },
        body: JSON.stringify({
          privacyConsent: true,
          termsAccepted: true,
          noticeVersion: "2026-11-29-v1",
          termsVersion: "2026-11-29-v1",
          language: window.PK && window.PK.lang === "as" ? "as" : "en",
          name: name,
          whatsapp: whatsapp
        })
      }
    );

    const data = await response.json().catch(function () {
      return null;
    });

    if (
      !response.ok ||
      !data ||
      data.ok !== true ||
      data.consentRequired !== false
    ) {
      throw new Error(
        (data && data.error) || "Unable to save consent. Please try again."
      );
    }

    if (data.profile) {
      window.PK_STUDENT.profile = data.profile;
    }

    closeModal();

    document.dispatchEvent(
      new CustomEvent("pk:privacy-consent-saved")
    );
  })()
    .catch(function (err) {
      showError(
        "consent",
        (err && err.message) || "Unable to save consent. Please try again."
      );
    })
    .finally(function () {
      setLoading(false);
    });
}

  function handleForgotPassword() {
    clearErrors();
    const emailEl = document.getElementById("studentSigninEmail");
    const email = (emailEl && emailEl.value.trim()) || "";
    if (!email) {
      showError("signin", "Enter your email above, then click Forgot password.");
      if (emailEl) emailEl.focus();
      return;
    }
    window.PK_FIREBASE.ready.then(function () {
      return window.PK_FIREBASE.auth.sendPasswordResetEmail(email);
    }).then(function () {
      const errEl = document.getElementById("studentSigninError");
      if (errEl) {
        errEl.style.color = "var(--muted)";
        errEl.textContent = "Password reset link sent to " + email + ". Check your inbox.";
        errEl.hidden = false;
        setTimeout(function () { errEl.style.color = ""; }, 6000);
      }
    }).catch(function (err) {
      showError("signin", (err && err.message) || "Could not send reset email");
    });
  }

  /* ---------- wiring ---------- */
  function wire() {
    if (modalReady) return;

    const overlay = document.getElementById("studentLoginOverlay");
    if (!overlay) return;

    modalReady = true;

    const closeBtn = document.getElementById("studentLoginClose");
    if (closeBtn) closeBtn.addEventListener("click", closeModal);

    overlay.addEventListener("click", function (e) {
      if (e.target === overlay) closeModal();
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && overlay.classList.contains("open")) closeModal();
    });

    overlay.querySelectorAll(".auth-tab").forEach(function (tab) {
      tab.addEventListener("click", function () { setMode(tab.dataset.mode); });
    });

    const googleBtn = document.getElementById("studentGoogleBtn");
    if (googleBtn) googleBtn.addEventListener("click", handleGoogle);

    const signinForm = document.getElementById("studentSigninForm");
    if (signinForm) signinForm.addEventListener("submit", handleSignin);

const signupForm = document.getElementById("studentSignupForm");
if (signupForm) signupForm.addEventListener("submit", handleSignup);

const consentForm = document.getElementById("studentConsentForm");
if (consentForm) consentForm.addEventListener("submit", handleConsent);

    const forgot = document.getElementById("studentForgotPassword");
    if (forgot) forgot.addEventListener("click", handleForgotPassword);
  }

  /* ---------- global open event ---------- */

  document.addEventListener("pk:open-login-modal", function (e) {
    const mode = (e && e.detail && e.detail.mode) ? e.detail.mode : "signin";
    openModal(mode);
  });

  /* ---------- public API ---------- */

  window.PK_LOGIN_MODAL = {
    open: openModal,
    close: closeModal
  };

  /* ---------- init ---------- */

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", wire);
  } else {
    wire();
  }

})();
