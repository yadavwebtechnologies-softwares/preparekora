"use strict";

(function () {

  const CONSENT_VERSION = "2026-11-29-v1";

  // Dead guard removed — #loginScreen id no longer exists in any page
  // if (document.getElementById("loginScreen")) return;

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
              '<div class="form-field" id="studentSignupPrivacyNotice">' +
                '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">' +
                  '<p class="form-label" style="margin:0;">Privacy notice</p>' +
                  '<div style="display:inline-flex;border:1px solid #e7e7e7;border-radius:6px;overflow:hidden;">' +
                    '<button type="button" class="privacy-lang-btn" data-privacy-lang="en" style="padding:4px 10px;font-size:11px;border:none;background:#171717;color:#ffffff;cursor:pointer;font-weight:500;">English</button>' +
                    '<button type="button" class="privacy-lang-btn" data-privacy-lang="as" style="padding:4px 10px;font-size:11px;border:none;background:transparent;color:#737373;cursor:pointer;font-weight:500;border-left:1px solid #e7e7e7;">অসমীয়া</button>' +
                  '</div>' +
                '</div>' +
                '<p class="form-hint" data-privacy-text="en">' +
                  'We collect your name and email; WhatsApp is optional. Firebase Authentication manages your password. We use account details to provide sign-in, tests, results, test history and support. We also process your test answers, scores and Premium/eBook request details when applicable. Firebase/Google and Cloudflare may process data to operate the service. Authorised PrepareKora administrators may access relevant records. We do not use this information for advertising.' +
                '</p>' +
                '<p class="form-hint" data-privacy-text="as" hidden>' +
                  'আমি আপোনাৰ নাম আৰু ইমেইল সংগ্ৰহ কৰোঁ; WhatsApp নম্বৰ ঐচ্ছিক। Firebase Authentication-এ আপোনাৰ পাছৱৰ্ড পৰিচালনা কৰে। ছাইন ইন, পৰীক্ষা, ফলাফল, পৰীক্ষাৰ ইতিহাস আৰু সহায় আগবঢ়াবলৈ একাউণ্টৰ তথ্য ব্যৱহাৰ কৰা হয়। আপোনাৰ পৰীক্ষাৰ উত্তৰ, নম্বৰ আৰু প্ৰযোজ্য ক্ষেত্ৰত Premium/eBook অনুৰোধৰ তথ্যও প্ৰক্ৰিয়াকৰণ কৰা হয়। সেৱা চলাবলৈ Firebase/Google আৰু Cloudflare-এ তথ্য প্ৰক্ৰিয়াকৰণ কৰিব পাৰে। অনুমোদিত PrepareKora প্ৰশাসকে প্ৰাসংগিক তথ্য চাব পাৰে। এই তথ্য বিজ্ঞাপনৰ বাবে ব্যৱহাৰ কৰা নহয়।' +
                '</p>' +
              '</div>' +
              '<label style="display:flex;align-items:flex-start;gap:10px;margin:8px 0 10px;cursor:pointer;">' +
                '<input type="checkbox" id="studentSignupTermsPrivacyConsent" style="width:18px;height:18px;margin-top:2px;flex-shrink:0;">' +
                '<span style="font-size:12px;line-height:1.5;">I agree to the <a href="terms.html" target="_blank" rel="noopener">Terms &amp; Conditions</a> and confirm that I have read the <a href="privacy.html" target="_blank" rel="noopener">Privacy Policy</a>.</span>' +
              '</label>' +
              '<label style="display:flex;align-items:flex-start;gap:10px;margin:8px 0 14px;cursor:pointer;">' +
                '<input type="checkbox" id="studentSignupAgeConsent" style="width:18px;height:18px;margin-top:2px;flex-shrink:0;">' +
                '<span style="font-size:12px;line-height:1.5;">I confirm that I am 18 years of age or older.</span>' +
              '</label>' +
              '<p class="auth-form-error" id="studentSignupError" hidden></p>' +
              '<button class="btn btn-primary btn-block" id="studentSignupSubmit" type="submit" disabled>Create account</button>' +
            '</form>' +

            '<form id="studentConsentForm" class="auth-form is-hidden" novalidate>' +
              '<div class="form-field" id="studentExistingPrivacyNotice">' +
                '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">' +
                  '<p class="form-label" style="margin:0;">Privacy notice</p>' +
                  '<div style="display:inline-flex;border:1px solid #e7e7e7;border-radius:6px;overflow:hidden;">' +
                    '<button type="button" class="privacy-lang-btn" data-privacy-lang="en" style="padding:4px 10px;font-size:11px;border:none;background:#171717;color:#ffffff;cursor:pointer;font-weight:500;">English</button>' +
                    '<button type="button" class="privacy-lang-btn" data-privacy-lang="as" style="padding:4px 10px;font-size:11px;border:none;background:transparent;color:#737373;cursor:pointer;font-weight:500;border-left:1px solid #e7e7e7;">অসমীয়া</button>' +
                  '</div>' +
                '</div>' +
                '<p class="form-hint" data-privacy-text="en">' +
                  'We collect your name and email; WhatsApp is optional. Firebase Authentication manages your password. We use account details to provide sign-in, tests, results, test history and support. We also process your test answers, scores and Premium/eBook request details when applicable. Firebase/Google and Cloudflare may process data to operate the service. Authorised PrepareKora administrators may access relevant records. We do not use this information for advertising.' +
                '</p>' +
                '<p class="form-hint" data-privacy-text="as" hidden>' +
                  'আমি আপোনাৰ নাম আৰু ইমেইল সংগ্ৰহ কৰোঁ; WhatsApp নম্বৰ ঐচ্ছিক। Firebase Authentication-এ আপোনাৰ পাছৱৰ্ড পৰিচালনা কৰে। ছাইন ইন, পৰীক্ষা, ফলাফল, পৰীক্ষাৰ ইতিহাস আৰু সহায় আগবঢ়াবলৈ একাউণ্টৰ তথ্য ব্যৱহাৰ কৰা হয়। আপোনাৰ পৰীক্ষাৰ উত্তৰ, নম্বৰ আৰু প্ৰযোজ্য ক্ষেত্ৰত Premium/eBook অনুৰোধৰ তথ্যও প্ৰক্ৰিয়াকৰণ কৰা হয়। সেৱা চলাবলৈ Firebase/Google আৰু Cloudflare-এ তথ্য প্ৰক্ৰিয়াকৰণ কৰিব পাৰে। অনুমোদিত PrepareKora প্ৰশাসকে প্ৰাসংগিক তথ্য চাব পাৰে। এই তথ্য বিজ্ঞাপনৰ বাবে ব্যৱহাৰ কৰা নহয়।' +
                '</p>' +
              '</div>' +
              '<label style="display:flex;align-items:flex-start;gap:10px;margin:8px 0 10px;cursor:pointer;">' +
                '<input type="checkbox" id="studentExistingTermsPrivacyConsent" style="width:18px;height:18px;margin-top:2px;flex-shrink:0;">' +
                '<span style="font-size:12px;line-height:1.5;">I agree to the <a href="terms.html" target="_blank" rel="noopener">Terms &amp; Conditions</a> and confirm that I have read the <a href="privacy.html" target="_blank" rel="noopener">Privacy Policy</a>.</span>' +
              '</label>' +
              '<label style="display:flex;align-items:flex-start;gap:10px;margin:8px 0 14px;cursor:pointer;">' +
                '<input type="checkbox" id="studentExistingAgeConsent" style="width:18px;height:18px;margin-top:2px;flex-shrink:0;">' +
                '<span style="font-size:12px;line-height:1.5;">I confirm that I am 18 years of age or older.</span>' +
              '</label>' +
              '<p class="auth-form-error" id="studentConsentError" hidden></p>' +
              '<button class="btn btn-primary btn-block" id="studentConsentSubmit" type="submit" disabled>Accept and continue</button>' +
            '</form>' +

          '</div>' +

        '</div>' +
      '</div>';

    document.body.appendChild(overlay);
  }

  /* ---------- open / close ---------- */

  let currentMode = "signin";
  let modeTimeoutId = null;

  function setPrivacyLang(container, lang) {
    if (!container) return;
    container.querySelectorAll(".privacy-lang-btn").forEach(function (b) {
      const active = b.dataset.privacyLang === lang;
      b.style.background = active ? "#171717" : "transparent";
      b.style.color = active ? "#ffffff" : "#737373";
    });
    container.querySelectorAll("[data-privacy-text]").forEach(function (t) {
      t.hidden = t.dataset.privacyText !== lang;
    });
  }

  function wirePrivacyToggle(container) {
    if (!container) return;
    container.querySelectorAll(".privacy-lang-btn").forEach(function (b) {
      b.addEventListener("click", function () {
        setPrivacyLang(container, b.dataset.privacyLang);
      });
    });
  }

  function resetPrivacyLang() {
    setPrivacyLang(document.getElementById("studentSignupPrivacyNotice"), "en");
    setPrivacyLang(document.getElementById("studentExistingPrivacyNotice"), "en");
  }

  function resetConsentCheckboxes() {
    ["studentSignupTermsPrivacyConsent", "studentSignupAgeConsent",
     "studentExistingTermsPrivacyConsent", "studentExistingAgeConsent"].forEach(function (id) {
      const el = document.getElementById(id);
      if (el) el.checked = false;
    });
    updateSubmitStates();
  }

  function updateSubmitStates() {
    const stp = document.getElementById("studentSignupTermsPrivacyConsent");
    const sa = document.getElementById("studentSignupAgeConsent");
    const sb = document.getElementById("studentSignupSubmit");
    if (sb) sb.disabled = !(stp && stp.checked && sa && sa.checked);

    const etp = document.getElementById("studentExistingTermsPrivacyConsent");
    const ea = document.getElementById("studentExistingAgeConsent");
    const eb = document.getElementById("studentConsentSubmit");
    if (eb) eb.disabled = !(etp && etp.checked && ea && ea.checked);
  }

  function openModal(mode) {
    mountModal();
    wire();
    const overlay = document.getElementById("studentLoginOverlay");
    if (!overlay) return;
    applyModeSync(mode || "signin");
    clearErrors();
    resetConsentCheckboxes();
    resetPrivacyLang();
    overlay.classList.add("open");
    overlay.setAttribute("aria-hidden", "false");
    setTimeout(function () {
      const el = mode === "signup" ? document.getElementById("studentSignupName") : document.getElementById("studentSigninEmail");
      if (el) el.focus();
    }, 60);
  }

  function closeModal(opts) {
    const wasSuccess = !!(opts && typeof opts === "object" && opts.success === true);
    const overlay = document.getElementById("studentLoginOverlay");
    if (!overlay) return;
    const focused = document.activeElement;
    if (focused && overlay.contains(focused) && typeof focused.blur === "function") focused.blur();
    overlay.classList.remove("open");
    overlay.setAttribute("aria-hidden", "true");
    clearErrors();
    setLoading(false);
    if (!wasSuccess) {
      try { sessionStorage.removeItem("pk_pending_test"); } catch (e) {}
    }
    try { document.dispatchEvent(new CustomEvent("pk:login-modal-closed", { detail: { success: wasSuccess } })); } catch (e) {}
  }

  /* ---------- mode switching ---------- */

  function applyModeSync(mode) {
    mode = ["signin", "signup", "consent"].includes(mode) ? mode : "signin";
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
      title.textContent = isConsent ? "Review and accept"
        : mode === "signup" ? "Create your account" : "Welcome back";
      title.style.opacity = "1";
    }
    if (sub) {
      sub.textContent = isConsent ? "Please review the updated Privacy Notice and Terms to continue using your account."
        : mode === "signup" ? "Free forever. No credit card required."
        : "Sign in to take tests and track your progress.";
      sub.style.opacity = "1";
    }
  }

  function setMode(mode) {
    if (!["signin", "signup", "consent"].includes(mode)) return;
    if (mode === currentMode) return;

    const signinForm = document.getElementById("studentSigninForm");
    const signupForm = document.getElementById("studentSignupForm");
    const consentForm = document.getElementById("studentConsentForm");
    const title = document.getElementById("studentLoginTitle");
    const sub = document.getElementById("studentLoginSub");
    const googleBtn = document.getElementById("studentGoogleBtn");
    const divider = document.querySelector("#studentLoginOverlay .auth-divider");
    const tabs = document.querySelector("#studentLoginOverlay .auth-tabs");

    if (!signinForm || !signupForm || !consentForm) return;

    currentMode = mode;
    const isConsent = mode === "consent";

    if (modeTimeoutId) { clearTimeout(modeTimeoutId); modeTimeoutId = null; }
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
        title.textContent = isConsent ? "Review and accept"
          : mode === "signup" ? "Create your account" : "Welcome back";
        title.style.opacity = "1";
      }
      if (sub) {
        sub.textContent = isConsent ? "Please review the updated Privacy Notice and Terms to continue using your account."
          : mode === "signup" ? "Free forever. No credit card required."
          : "Sign in to take tests and track your progress.";
        sub.style.opacity = "1";
      }
    }, 150);
  }

  function clearErrors() {
    ["studentSigninError", "studentSignupError", "studentConsentError"].forEach(function (id) {
      const el = document.getElementById(id);
      if (el) { el.textContent = ""; el.hidden = true; }
    });
  }

  function setLoading(loading) {
    const buttons = document.querySelectorAll("#studentLoginOverlay button[type='submit'], #studentGoogleBtn");
    buttons.forEach(function (b) { b.disabled = !!loading; });
    if (!loading) updateSubmitStates();
  }

  function showError(which, msg) {
    const ids = { signup: "studentSignupError", consent: "studentConsentError", signin: "studentSigninError" };
    const el = document.getElementById(ids[which] || ids.signin);
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
  }

  /* ---------- handlers ---------- */

  function dismissAgeModal() {
    try {
      const ageOverlay = document.getElementById("studentAgeOverlay");
      if (ageOverlay) {
        ageOverlay.classList.remove("open");
        ageOverlay.setAttribute("aria-hidden", "true");
      }
    } catch (e) {}
  }

  function handleGoogle() {
    clearErrors();
    const signupMode = currentMode === "signup";
    let signupData = null;

    if (signupMode) {
      const nameEl = document.getElementById("studentSignupName");
      const waEl = document.getElementById("studentSignupWhatsApp");
      const termsPrivacyEl = document.getElementById("studentSignupTermsPrivacyConsent");
      const ageEl = document.getElementById("studentSignupAgeConsent");

      const name = nameEl.value.trim();
      const wa = waEl.value.replace(/[\s-]/g, "");

      if (name.length < 2) { showError("signup", "Please enter your name"); nameEl.focus(); return; }
      if (wa && !/^[0-9]{10,15}$/.test(wa)) { showError("signup", "Enter a valid WhatsApp number"); waEl.focus(); return; }
      if (!termsPrivacyEl || !termsPrivacyEl.checked) {
        showError("signup", "Please agree to the Terms & Conditions and confirm you have read the Privacy Policy");
        if (termsPrivacyEl) termsPrivacyEl.focus();
        return;
      }
      if (!ageEl || !ageEl.checked) {
        showError("signup", "You must confirm that you are 18 years of age or older");
        if (ageEl) ageEl.focus();
        return;
      }

      signupData = { name: name, whatsapp: wa };
    }

    setLoading(true);

    window.PK_STUDENT.loginWithGoogle()
      .then(function (result) {
        const user = result && result.user ? result.user : window.PK_FIREBASE.auth.currentUser;
        if (!user) throw new Error("Google sign-in did not return a user.");

        const additionalInfo = result && result.additionalUserInfo;
        const newUser = !!(additionalInfo && additionalInfo.isNewUser === true);

        if (!signupMode && newUser) {
          return Promise.resolve(typeof user.delete === "function" ? user.delete() : null)
            .catch(function () {})
            .then(function () {
              setMode("signup");
              showError("signup", "This is a new Google account. Please complete the form, agree to the Terms & Privacy Policy, confirm you are 18+, then continue with Google.");
            });
        }

        if (!signupMode) {
          closeModal({ success: true });
          return;
        }

        return user.getIdToken().then(function (token) {
          function postJSON(path, payload, label) {
            return fetch("https://preparekora-api.yadavsubba2003.workers.dev/api" + path, {
              method: "POST",
              headers: { "Content-Type": "application/json", Authorization: "Bearer " + token },
              body: JSON.stringify(payload)
            }).then(function (res) {
              return res.json().catch(function () { return null; }).then(function (data) {
                if (!res.ok) throw new Error((data && data.error) || (label + " failed: HTTP " + res.status));
                return data;
              });
            });
          }

          return postJSON("/age/submit", {
            ageConsent: true,
            method: "self_declared"
          }, "Age declaration").then(function () {
            return postJSON("/students/me/privacy-consent", {
              privacyConsent: true,
              termsAccepted: true,
              noticeVersion: CONSENT_VERSION,
              termsVersion: CONSENT_VERSION,
              language: window.PK && window.PK.lang === "as" ? "as" : "en",
              name: signupData.name,
              whatsapp: signupData.whatsapp
            }, "Privacy consent");
          });
        }).then(function () {
          closeModal({ success: true });
          dismissAgeModal();
          document.dispatchEvent(new CustomEvent("pk:age-verified"));
          document.dispatchEvent(new CustomEvent("pk:privacy-consent-saved"));
        });
      })
      .catch(function (err) {
        const code = (err && err.code) || "";
        const which = currentMode === "signup" ? "signup" : "signin";

        if (code === "auth/popup-closed-by-user" || code === "auth/cancelled-popup-request") return;
        if (code === "auth/popup-blocked") {
          showError(which, "Popup blocked. Please allow popups and try again.");
        } else {
          showError(which, (err && err.message) || "Google sign-in failed");
        }
      })
      .finally(function () { setLoading(false); });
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
      .then(function () { closeModal({ success: true }); })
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
    const termsPrivacyEl = document.getElementById("studentSignupTermsPrivacyConsent");
    const ageEl = document.getElementById("studentSignupAgeConsent");

    const name = nameEl.value.trim();
    const email = emailEl.value.trim();
    const password = passEl.value;
    const wa = waEl.value.replace(/[\s-]/g, "");

    if (name.length < 2) { showError("signup", "Please enter your name"); nameEl.focus(); return; }
    if (!email) { showError("signup", "Enter your email"); emailEl.focus(); return; }
    if (password.length < 6) { showError("signup", "Password must be at least 6 characters"); passEl.focus(); return; }
    if (wa.length > 0 && !/^[0-9]{10,15}$/.test(wa)) { showError("signup", "Enter a valid WhatsApp number"); waEl.focus(); return; }
    if (!termsPrivacyEl || !termsPrivacyEl.checked) {
      showError("signup", "Please agree to the Terms & Conditions and confirm you have read the Privacy Policy");
      if (termsPrivacyEl) termsPrivacyEl.focus();
      return;
    }
    if (!ageEl || !ageEl.checked) {
      showError("signup", "You must confirm that you are 18 years of age or older");
      if (ageEl) ageEl.focus();
      return;
    }

    setLoading(true);

    window.PK_STUDENT.signup(email, password, name, wa)
      .then(function (cred) {
        if (!cred || !cred.user) throw new Error("Account creation failed. Please try again.");
        return cred.user.getIdToken().then(function (token) {
          function postJSON(path, payload, label) {
            return fetch("https://preparekora-api.yadavsubba2003.workers.dev/api" + path, {
              method: "POST",
              headers: { "Content-Type": "application/json", Authorization: "Bearer " + token },
              body: JSON.stringify(payload)
            }).then(function (res) {
              return res.json().catch(function () { return null; }).then(function (data) {
                if (!res.ok) throw new Error((data && data.error) || (label + " failed: HTTP " + res.status));
                return data;
              });
            });
          }

          return postJSON("/age/submit", {
            ageConsent: true,
            method: "self_declared"
          }, "Age declaration").then(function () {
            return postJSON("/students/me/privacy-consent", {
              privacyConsent: true,
              termsAccepted: true,
              noticeVersion: CONSENT_VERSION,
              termsVersion: CONSENT_VERSION,
              language: window.PK && window.PK.lang === "as" ? "as" : "en",
              name: name,
              whatsapp: wa
            }, "Privacy consent");
          });
        }).then(function () {
          closeModal({ success: true });
          dismissAgeModal();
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
          showError("signup", (err && err.message) || "Sign-up failed. Please try again.");
        }
      })
      .finally(function () { setLoading(false); });
  }

  function handleConsent(e) {
    e.preventDefault();
    clearErrors();

    const termsPrivacyEl = document.getElementById("studentExistingTermsPrivacyConsent");
    const ageEl = document.getElementById("studentExistingAgeConsent");

    if (!termsPrivacyEl || !termsPrivacyEl.checked) {
      showError("consent", "Please agree to the Terms & Conditions and confirm you have read the Privacy Policy");
      if (termsPrivacyEl) termsPrivacyEl.focus();
      return;
    }
    if (!ageEl || !ageEl.checked) {
      showError("consent", "You must confirm that you are 18 years of age or older");
      if (ageEl) ageEl.focus();
      return;
    }

    setLoading(true);

    (async function () {
      await window.PK_FIREBASE.ready;
      const auth = window.PK_FIREBASE.auth;
      const user = auth && auth.currentUser;
      if (!user) throw new Error("Your session has expired. Please sign in again.");

      const token = await user.getIdToken(true);
      const profile = (window.PK_STUDENT && window.PK_STUDENT.profile) || {};
      const name = String(profile.name || user.displayName || (user.email ? user.email.split("@")[0] : "")).trim();
      const whatsapp = String(profile.whatsapp || "").trim();

      // Ensure age declaration exists (for existing users without it)
      const ageStatusRes = await fetch("https://preparekora-api.yadavsubba2003.workers.dev/api/age/status", {
        headers: { Authorization: "Bearer " + token, Accept: "application/json" }
      });
      let ageVerified = false;
      if (ageStatusRes.ok) {
        const ageStatus = await ageStatusRes.json();
        ageVerified = !!(ageStatus && ageStatus.verified === true);
      }
      if (!ageVerified) {
        await fetch("https://preparekora-api.yadavsubba2003.workers.dev/api/age/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Authorization: "Bearer " + token },
          body: JSON.stringify({ ageConsent: true, method: "self_declared" })
        });
      }

      const response = await fetch(
        "https://preparekora-api.yadavsubba2003.workers.dev/api/students/me/privacy-consent",
        {
          method: "POST",
          headers: { "Content-Type": "application/json", Authorization: "Bearer " + token },
          body: JSON.stringify({
            privacyConsent: true,
            termsAccepted: true,
            noticeVersion: CONSENT_VERSION,
            termsVersion: CONSENT_VERSION,
            language: window.PK && window.PK.lang === "as" ? "as" : "en",
            name: name,
            whatsapp: whatsapp
          })
        }
      );

      const data = await response.json().catch(function () { return null; });

      if (!response.ok || !data || data.ok !== true || data.consentRequired !== false) {
        throw new Error((data && data.error) || "Unable to save consent. Please try again.");
      }

      if (data.profile) {
        window.PK_STUDENT.profile = data.profile;
      }

      closeModal({ success: true });
      document.dispatchEvent(new CustomEvent("pk:privacy-consent-saved"));
    })()
      .catch(function (err) {
        showError("consent", (err && err.message) || "Unable to save consent. Please try again.");
      })
      .finally(function () { setLoading(false); });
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

    ["studentSignupTermsPrivacyConsent", "studentSignupAgeConsent",
     "studentExistingTermsPrivacyConsent", "studentExistingAgeConsent"].forEach(function (id) {
      const el = document.getElementById(id);
      if (el) el.addEventListener("change", updateSubmitStates);
    });

    wirePrivacyToggle(document.getElementById("studentSignupPrivacyNotice"));
    wirePrivacyToggle(document.getElementById("studentExistingPrivacyNotice"));

    updateSubmitStates();
  }

  /* ---------- global open event ---------- */

  document.addEventListener("pk:open-login-modal", function (e) {
    const mode = (e && e.detail && e.detail.mode) ? e.detail.mode : "signin";
    openModal(mode);
  });

  /* ---------- public API ---------- */

  window.PK_LOGIN_MODAL = { open: openModal, close: closeModal };

  /* ---------- init ---------- */

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", wire);
  } else {
    wire();
  }

})();
