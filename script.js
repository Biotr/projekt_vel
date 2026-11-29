// Obsługa cofnięcia zgody Cookiebot: przeładowanie strony tylko przy cofnięciu wcześniej udzielonej kategorii
let previousConsent = null;

window.addEventListener("CookiebotOnConsentReady", () => {
  const consent = window.Cookiebot && window.Cookiebot.consent;
  if (!consent) return;

  const currentConsent = {
    statistics: Boolean(consent.statistics),
    marketing: Boolean(consent.marketing),
  };

  if (previousConsent !== null) {
    const revokedStatistics = previousConsent.statistics && !currentConsent.statistics;
    const revokedMarketing = previousConsent.marketing && !currentConsent.marketing;

    if (revokedStatistics || revokedMarketing) {
      previousConsent = currentConsent;
      window.location.reload();
      return;
    }
  }

  previousConsent = currentConsent;
});

document.addEventListener("DOMContentLoaded", () => {
  window.dataLayer = window.dataLayer || [];

  const privacySettingsBtn = document.getElementById("privacy-settings-btn");
  if (privacySettingsBtn) {
    privacySettingsBtn.addEventListener("click", () => {
      if (window.Cookiebot && typeof window.Cookiebot.renew === "function") {
        window.Cookiebot.renew();
      }
    });
  }

  function pushDataLayer(payload) {
    window.dataLayer.push(payload);
  }

  const FORM_ID = "lead-form";
  const formSection = document.getElementById("formularz");
  const leadForm = document.getElementById(FORM_ID);
  const firstNameInput = document.getElementById("first-name");
  const emailInput = document.getElementById("email");
  const bikeTypeSelect = document.getElementById("bike-type");
  const demoConsentCheckbox = document.getElementById("demo-consent");
  const submitButton = leadForm ? leadForm.querySelector('button[type="submit"]') : null;
  const successBox = document.getElementById("form-success");

  let hasFormStarted = false;
  let hasSubmitted = false;

  const ctaLinks = document.querySelectorAll("[data-scroll-form]");

  // Kliknięcie CTA: sygnał cta_click do dataLayer, płynne przewinięcie do #formularz i przeniesienie fokusu
  ctaLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      const ctaLocation = link.dataset.ctaLocation || "unknown";
      pushDataLayer({
        event: "cta_click",
        cta_location: ctaLocation,
      });

      if (!formSection) return;

      event.preventDefault();
      formSection.scrollIntoView({ behavior: "smooth", block: "start" });

      window.setTimeout(() => {
        if (hasSubmitted && successBox) {
          successBox.focus({ preventScroll: true });
        } else if (firstNameInput) {
          firstNameInput.focus({ preventScroll: true });
        }
      }, 300);
    });
  });

  if (!leadForm) return;

  // Sygnał form_start: raz na wyświetlenie strony przy pierwszej zmianie wartości pola formularza
  function handleFormStart() {
    if (hasFormStarted || hasSubmitted) return;
    hasFormStarted = true;
    pushDataLayer({
      event: "form_start",
      form_id: FORM_ID,
    });
  }

  leadForm.addEventListener("input", handleFormStart);
  leadForm.addEventListener("change", handleFormStart);

  const allowedBikeTypes = new Set(["szosa", "gravel", "mtb"]);
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function setFieldError(inputEl, errorElId, message) {
    const errorEl = document.getElementById(errorElId);
    if (!inputEl || !errorEl) return;

    if (message) {
      inputEl.setAttribute("aria-invalid", "true");
      errorEl.textContent = message;
    } else {
      inputEl.removeAttribute("aria-invalid");
      errorEl.textContent = "";
    }
  }

  function validateFirstName() {
    const value = firstNameInput.value.trim();
    if (value.length < 2) {
      setFieldError(firstNameInput, "first-name-error", "Podaj imię składające się z co najmniej 2 znaków.");
      return false;
    }
    setFieldError(firstNameInput, "first-name-error", "");
    return true;
  }

  function validateEmail() {
    const value = emailInput.value.trim();
    if (!emailPattern.test(value)) {
      setFieldError(emailInput, "email-error", "Podaj poprawny format adresu e-mail (np. test@example.com).");
      return false;
    }
    setFieldError(emailInput, "email-error", "");
    return true;
  }

  function validateBikeType() {
    const value = bikeTypeSelect.value;
    if (!allowedBikeTypes.has(value)) {
      setFieldError(bikeTypeSelect, "bike-type-error", "Wybierz typ swojego roweru: szosa, gravel lub MTB.");
      return false;
    }
    setFieldError(bikeTypeSelect, "bike-type-error", "");
    return true;
  }

  function validateDemoConsent() {
    if (!demoConsentCheckbox.checked) {
      setFieldError(demoConsentCheckbox, "demo-consent-error", "Zaznacz potwierdzenie działania formularza w trybie demo.");
      return false;
    }
    setFieldError(demoConsentCheckbox, "demo-consent-error", "");
    return true;
  }

  firstNameInput.addEventListener("blur", validateFirstName);
  emailInput.addEventListener("blur", validateEmail);
  bikeTypeSelect.addEventListener("change", validateBikeType);
  demoConsentCheckbox.addEventListener("change", validateDemoConsent);

  leadForm.addEventListener("submit", (event) => {
    event.preventDefault();

    // Blokada przed podwójnym sukcesem w tym samym wyświetleniu strony
    if (hasSubmitted) return;

    // Walidacja wszystkich pól przed wywołaniem sukcesu
    const isFirstNameValid = validateFirstName();
    const isEmailValid = validateEmail();
    const isBikeTypeValid = validateBikeType();
    const isDemoConsentValid = validateDemoConsent();

    if (!isFirstNameValid) {
      firstNameInput.focus();
      return;
    }
    if (!isEmailValid) {
      emailInput.focus();
      return;
    }
    if (!isBikeTypeValid) {
      bikeTypeSelect.focus();
      return;
    }
    if (!isDemoConsentValid) {
      demoConsentCheckbox.focus();
      return;
    }

    // Potwierdzony sukces demonstracyjny: blokada przycisku, komunikat w DOM i jeden sygnał lead_success (Zero PII)
    hasSubmitted = true;

    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = "Demonstracja zakończona";
    }

    firstNameInput.disabled = true;
    emailInput.disabled = true;
    bikeTypeSelect.disabled = true;
    demoConsentCheckbox.disabled = true;

    pushDataLayer({
      event: "lead_success",
      form_id: FORM_ID,
    });

    if (successBox) {
      successBox.hidden = false;
      successBox.focus();
    }
  });
});