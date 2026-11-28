(function () {
  "use strict";

  const CONTACT_EMAIL = "alprcrk@hotmail.com";

  /**
   * Yardımcılar
   */
  const select = (el, all = false) => {
    el = el.trim();
    return all ? [...document.querySelectorAll(el)] : document.querySelector(el);
  };

  const header = select("#header");
  const navbar = select("#navbar");
  const toggle = select(".mobile-nav-toggle");
  const navlinks = select("#navbar .nav-link", true);
  const sections = select("section", true);
  let portfolioIsotope = null;

  /**
   * Mobil menü
   */
  const setMobileMenu = (open) => {
    navbar.classList.toggle("navbar-mobile", open);
    toggle.classList.toggle("bi-list", !open);
    toggle.classList.toggle("bi-x", open);
    toggle.setAttribute("aria-expanded", String(open));
  };

  toggle.addEventListener("click", () => {
    setMobileMenu(!navbar.classList.contains("navbar-mobile"));
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && navbar.classList.contains("navbar-mobile")) {
      setMobileMenu(false);
      toggle.focus();
    }
  });

  /**
   * Bölüm gösterme (tek sayfa geçişleri)
   */
  const setActiveLink = (hash) => {
    navlinks.forEach((item) => {
      const active = item.getAttribute("href") === hash;
      item.classList.toggle("active", active);
      if (active) item.setAttribute("aria-current", "page");
      else item.removeAttribute("aria-current");
    });
  };

  const showSection = (hash, animate = true) => {
    const section = hash && hash !== "#header" ? select(hash) : null;

    setActiveLink(section ? hash : "#header");
    if (navbar.classList.contains("navbar-mobile")) setMobileMenu(false);

    if (!section || section.tagName !== "SECTION") {
      header.classList.remove("header-top");
      sections.forEach((item) => item.classList.remove("section-show"));
      return;
    }

    const reveal = () => {
      sections.forEach((item) => item.classList.remove("section-show"));
      section.classList.add("section-show");
      window.scrollTo(0, 0);
      // Isotope gizli bölümde ölçüm yapamadığı için görünür olunca yeniden yerleştir
      if (hash === "#portfolio" && portfolioIsotope) portfolioIsotope.layout();
    };

    if (!header.classList.contains("header-top")) {
      header.classList.add("header-top");
      animate ? setTimeout(reveal, 350) : reveal();
    } else {
      reveal();
    }
  };

  // Menü ve iç bağlantılar (#about, #portfolio...) için ortak davranış
  document.addEventListener("click", (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;
    const hash = link.getAttribute("href");
    if (hash.length < 2 || !select(hash)) return;

    e.preventDefault();
    if (window.location.hash !== hash) {
      history.pushState(null, "", hash === "#header" ? window.location.pathname : hash);
    }
    showSection(hash);
  });

  // Tarayıcının geri/ileri tuşları
  window.addEventListener("popstate", () => showSection(window.location.hash));

  // Sayfa doğrudan bir bölüm bağlantısıyla açıldıysa
  window.addEventListener("load", () => {
    if (window.location.hash) showSection(window.location.hash);
  });

  /**
   * Projeler: filtre
   */
  window.addEventListener("load", () => {
    const portfolioContainer = select(".portfolio-container");
    if (!portfolioContainer || typeof Isotope === "undefined") return;

    portfolioIsotope = new Isotope(portfolioContainer, {
      itemSelector: ".portfolio-item",
      layoutMode: "fitRows",
    });

    // Web fontları geç yüklenirse açıklama yükseklikleri değişir; yeniden yerleştir
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => portfolioIsotope.layout());
    }

    const filters = select("#portfolio-flters li", true);
    const applyFilter = (el) => {
      filters.forEach((f) => {
        f.classList.remove("filter-active");
        f.setAttribute("aria-pressed", "false");
      });
      el.classList.add("filter-active");
      el.setAttribute("aria-pressed", "true");
      portfolioIsotope.arrange({ filter: el.getAttribute("data-filter") });
    };

    filters.forEach((el) => {
      el.setAttribute("aria-pressed", String(el.classList.contains("filter-active")));
      el.addEventListener("click", () => applyFilter(el));
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          applyFilter(el);
        }
      });
    });
  });

  /**
   * Projeler: görsel büyütme
   */
  if (typeof GLightbox !== "undefined") {
    GLightbox({ selector: ".portfolio-lightbox" });
  }

  /**
   * İletişim formu
   * GitHub Pages sunucu tarafı kod (PHP) çalıştırmaz. Mesajlar FormSubmit
   * (https://formsubmit.co) üzerinden CONTACT_EMAIL adresine iletilir.
   * İlk gönderimde FormSubmit bu adrese bir onay (activation) e-postası yollar;
   * oradaki bağlantıya bir kez tıklandıktan sonra form kalıcı olarak çalışır.
   */
  // FormSubmit'in verdiği takma kimlik: e-posta adresi kaynak kodda açıkça görünmesin diye
  const FORM_ENDPOINT = "https://formsubmit.co/ajax/243c18bdd910d9940b106eddc14df1da";

  const form = select("#contact-form");
  if (form) {
    const errorBox = form.querySelector(".error-message");
    const sentBox = form.querySelector(".sent-message");
    const submitBtn = form.querySelector('button[type="submit"]');

    const showError = (html) => {
      sentBox.style.display = "none";
      errorBox.innerHTML = html;
      errorBox.style.display = "block";
    };

    const mailtoFallback = (data) =>
      "mailto:" + CONTACT_EMAIL +
      "?subject=" + encodeURIComponent(data.get("subject").trim()) +
      "&body=" + encodeURIComponent(
        data.get("message").trim() + "\n\n— " + data.get("name").trim() + " (" + data.get("email").trim() + ")"
      );

    const setLoading = (loading) => {
      submitBtn.disabled = loading;
      submitBtn.textContent = loading ? "Gönderiliyor…" : "Gönder";
      form.setAttribute("aria-busy", String(loading));
    };

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      errorBox.style.display = "none";
      sentBox.style.display = "none";

      if (!form.checkValidity()) {
        showError("Lütfen tüm alanları doldurun ve geçerli bir e-posta adresi girin.");
        const firstInvalid = form.querySelector(":invalid");
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const data = new FormData(form);
      // Bot tuzağı doluysa sessizce başarılı gibi davran
      if (data.get("_honey")) {
        form.reset();
        sentBox.textContent = "Mesajınız gönderildi. Teşekkürler!";
        sentBox.style.display = "block";
        return;
      }

      const payload = {
        name: data.get("name").trim(),
        email: data.get("email").trim(),
        _replyto: data.get("email").trim(),
        _subject: "Portfolyo iletişim: " + data.get("subject").trim(),
        Konu: data.get("subject").trim(),
        Mesaj: data.get("message").trim(),
        _template: "table",
        _captcha: "false",
      };

      setLoading(true);
      try {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 15000);
        const res = await fetch(FORM_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(payload),
          signal: controller.signal,
        });
        clearTimeout(timer);

        const json = await res.json().catch(() => ({}));
        const ok = res.ok && String(json.success) === "true";

        if (ok) {
          form.reset();
          sentBox.textContent = "Mesajınız gönderildi. En kısa sürede dönüş yapacağım, teşekkürler!";
          sentBox.style.display = "block";
        } else if (/activat/i.test(json.message || "")) {
          // Form henüz onaylanmadı (site sahibinin onay e-postasına tıklaması gerekiyor)
          showError(
            'Form şu an devreye alınıyor. Mesajınızı <a href="' + mailtoFallback(data) +
            '">e-posta ile göndermek için tıklayın</a>.'
          );
        } else {
          throw new Error(json.message || "HTTP " + res.status);
        }
      } catch (err) {
        showError(
          'Mesaj gönderilemedi. Lütfen <a href="' + mailtoFallback(data) +
          '">e-posta ile gönderin</a> ya da ' + CONTACT_EMAIL + " adresine yazın."
        );
      } finally {
        setLoading(false);
      }
    });
  }

  /**
   * Alt bilgi yılı
   */
  const year = select("#year");
  if (year) year.textContent = new Date().getFullYear();
})();
