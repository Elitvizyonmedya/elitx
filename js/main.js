/* ELITX site davranışları: menü, sayaç, filtre, SSS, form. */
(function () {
  "use strict";

  var SITE = window.ELITX || {};
  var PLACEHOLDER_ORIGIN = "https://elitvizyonmedya.github.io/elitx";

  function $(sel, root) {
    return (root || document).querySelector(sel);
  }
  function $all(sel, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  }
  function digits(value) {
    return String(value || "").replace(/\D/g, "");
  }
  function phoneOk(value) {
    var raw = String(value || "");
    return digits(raw).length >= 10 && !/[xX]/.test(raw);
  }
  function origin() {
    return String(SITE.siteUrl || PLACEHOLDER_ORIGIN).replace(/\/$/, "");
  }
  function rewriteUrl(url) {
    if (!url || origin() === PLACEHOLDER_ORIGIN) return url;
    return String(url).split(PLACEHOLDER_ORIGIN).join(origin());
  }
  function whatsappUrl(text) {
    var message = text || SITE.whatsappGreeting || "";
    var number = digits(SITE.whatsapp);
    var query = "text=" + encodeURIComponent(message);
    if (number.length >= 10) return "https://wa.me/" + number + "?" + query;
    return "https://api.whatsapp.com/send?" + query;
  }
  function mailtoUrl(subject, body) {
    var email = SITE.email || "batirel16@gmail.com";
    return "mailto:" + email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
  }
  function openExternal(url) {
    var popup = window.open(url, "_blank", "noopener,noreferrer");
    return !!popup;
  }

  function applySite() {
    var email = SITE.email || "batirel16@gmail.com";
    $all(".js-email").forEach(function (el) {
      el.textContent = email;
      if (el.tagName === "A") el.setAttribute("href", "mailto:" + email);
    });
    $all(".js-phone").forEach(function (el) {
      if (SITE.phoneDisplay) el.textContent = SITE.phoneDisplay;
      if (el.tagName !== "A") return;
      if (phoneOk(SITE.phoneTel)) el.setAttribute("href", "tel:" + SITE.phoneTel);
      else el.setAttribute("href", "iletisim.html");
    });
    $all(".js-location").forEach(function (el) {
      if (SITE.location) el.textContent = SITE.location;
    });
    $all(".js-hours").forEach(function (el) {
      if (SITE.hours) el.textContent = SITE.hours;
    });
    $all(".js-year").forEach(function (el) {
      el.textContent = String(new Date().getFullYear());
    });
    var quoteForm = document.getElementById("teklif-formu");
    if (quoteForm) quoteForm.setAttribute("action", "mailto:" + email);
    $all(".js-whatsapp").forEach(function (el) {
      var custom = el.getAttribute("data-wa-text");
      el.setAttribute("href", whatsappUrl(custom || ""));
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener noreferrer");
    });
    $all("[data-social]").forEach(function (el) {
      var key = el.getAttribute("data-social");
      var href = SITE.social && SITE.social[key];
      if (href) {
        el.setAttribute("href", href);
        el.setAttribute("target", "_blank");
        el.setAttribute("rel", "noopener noreferrer");
        el.removeAttribute("aria-disabled");
      } else {
        el.setAttribute("href", "#sosyal");
        el.setAttribute("aria-disabled", "true");
        el.setAttribute("title", "Sosyal hesap bağlantısı js/config.js içinden eklenecek");
        el.addEventListener("click", function (event) {
          event.preventDefault();
        });
      }
    });

    $all('link[rel="canonical"], link[rel="alternate"]').forEach(function (el) {
      el.setAttribute("href", rewriteUrl(el.getAttribute("href")));
    });
    $all('meta[property="og:url"], meta[property="og:image"], meta[name="twitter:image"]').forEach(function (el) {
      el.setAttribute("content", rewriteUrl(el.getAttribute("content")));
    });

    var ld = document.getElementById("ld-json");
    if (!ld) return;
    try {
      var data = JSON.parse(ld.textContent);
      var visit = function (node) {
        if (!node || typeof node !== "object") return;
        if (Array.isArray(node)) {
          node.forEach(visit);
          return;
        }
        Object.keys(node).forEach(function (key) {
          var value = node[key];
          if (typeof value === "string" && value.indexOf(PLACEHOLDER_ORIGIN) === 0) {
            node[key] = rewriteUrl(value);
          } else if (value && typeof value === "object") {
            visit(value);
          }
        });
        if (node.email) node.email = email;
      };
      visit(data);
      ld.textContent = JSON.stringify(data);
    } catch (err) {
      /* Yapılandırılmış veri bozuksa sayfa yine de çalışır. */
    }
  }

  function setupNav() {
    var btn = $(".menu-btn");
    var menu = $("#ana-menu");
    var backdrop = $(".nav-backdrop");
    var header = $(".nav");
    if (!btn || !menu || !header) return;
    var scrollY = 0;

    function setOpen(open) {
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      btn.setAttribute("aria-label", open ? "Menüyü kapat" : "Menüyü aç");
      menu.classList.toggle("is-open", open);
      if (backdrop) backdrop.hidden = !open;
      if (open) {
        scrollY = window.scrollY || 0;
        document.body.classList.add("menu-open");
        document.body.style.top = "-" + scrollY + "px";
      } else {
        document.body.classList.remove("menu-open");
        document.body.style.top = "";
        window.scrollTo(0, scrollY);
      }
    }

    btn.addEventListener("click", function () {
      setOpen(btn.getAttribute("aria-expanded") !== "true");
    });
    if (backdrop) backdrop.addEventListener("click", function () { setOpen(false); });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && btn.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        btn.focus();
      }
    });
    menu.addEventListener("click", function (event) {
      var link = event.target.closest("a");
      if (link) setOpen(false);
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 760 && btn.getAttribute("aria-expanded") === "true") setOpen(false);
    });

    function onScroll() {
      header.classList.toggle("is-stuck", window.scrollY > 12);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    var surec = document.getElementById("surec");
    var homeLink = $('.nav-links a[data-nav="home"]');
    var surecLink = $('.nav-links a[data-nav="surec"]');
    if (surec && homeLink && surecLink && "IntersectionObserver" in window) {
      var spy = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          var on = entry.isIntersecting;
          surecLink.classList.toggle("active", on);
          homeLink.classList.toggle("active", !on);
          if (on) {
            surecLink.setAttribute("aria-current", "true");
            homeLink.removeAttribute("aria-current");
          } else {
            surecLink.removeAttribute("aria-current");
            homeLink.setAttribute("aria-current", "page");
          }
        });
      }, { rootMargin: "-45% 0px -45% 0px", threshold: 0 });
      spy.observe(surec);
    }
  }

  function setupReveal() {
    var items = $all(".reveal");
    if (!items.length) return;
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("is-in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        io.unobserve(entry.target);
      });
    }, { threshold: 0.14, rootMargin: "0px 0px -32px 0px" });
    items.forEach(function (el) { io.observe(el); });
  }

  function setupCounters() {
    var nodes = $all("[data-count]");
    if (!nodes.length) return;
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function render(el, value) {
      var prefix = el.getAttribute("data-prefix") || "";
      var suffix = el.getAttribute("data-suffix") || "";
      el.textContent = prefix + value + suffix;
    }
    function play(el) {
      var target = Number(el.getAttribute("data-count"));
      if (reduce || !target) {
        render(el, target);
        return;
      }
      var start = performance.now();
      var duration = 1100;
      function frame(now) {
        var t = Math.min(1, (now - start) / duration);
        var eased = 1 - Math.pow(1 - t, 3);
        render(el, Math.round(target * eased));
        if (t < 1) requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    }

    if (!("IntersectionObserver" in window)) {
      nodes.forEach(play);
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        play(entry.target);
        io.unobserve(entry.target);
      });
    }, { threshold: 0.6 });
    nodes.forEach(function (el) { io.observe(el); });
  }

  function setupFilters() {
    var bar = $(".filters");
    if (!bar) return;
    var buttons = $all("[data-filter]", bar);
    var cards = $all("[data-cat]");
    var live = $(".filter-live");
    var empty = $(".filter-empty");

    function apply(filter) {
      var shown = 0;
      cards.forEach(function (card) {
        var cats = (card.getAttribute("data-cat") || "").split(/\s+/);
        var ok = filter === "all" || cats.indexOf(filter) !== -1;
        card.classList.toggle("is-hidden", !ok);
        if (ok) shown += 1;
      });
      buttons.forEach(function (button) {
        var on = button.getAttribute("data-filter") === filter;
        button.classList.toggle("on", on);
        button.setAttribute("aria-pressed", on ? "true" : "false");
      });
      if (live) {
        live.textContent = shown === 0
          ? "Bu kategoride gösterilecek örnek proje yok."
          : shown + " proje gösteriliyor";
      }
      if (empty) empty.hidden = shown !== 0;
    }

    bar.addEventListener("click", function (event) {
      var button = event.target.closest("[data-filter]");
      if (!button) return;
      var filter = button.getAttribute("data-filter");
      apply(filter);
      var url = new URL(window.location.href);
      if (filter === "all") url.searchParams.delete("k");
      else url.searchParams.set("k", filter);
      history.replaceState(null, "", url.pathname + url.search + url.hash);
    });

    var initial = new URLSearchParams(window.location.search).get("k") || "all";
    if (!buttons.some(function (button) { return button.getAttribute("data-filter") === initial; })) {
      initial = "all";
    }
    apply(initial);
  }

  function setupFaq() {
    var root = $(".faq");
    if (!root) return;
    $all("details", root).forEach(function (item) {
      item.addEventListener("toggle", function () {
        if (!item.open) return;
        $all("details", root).forEach(function (other) {
          if (other !== item) other.open = false;
        });
      });
    });
  }

  function setupForm() {
    var form = $("#teklif-formu");
    if (!form) return;
    var body = $(".form-body", form);
    var success = $(".form-success", form);
    var alertBox = $(".form-alert", form);
    var params = new URLSearchParams(window.location.search);
    var wanted = params.get("hizmet");
    if (wanted) {
      $all('input[name="hizmet"]', form).forEach(function (input) {
        input.checked = input.value === wanted;
      });
    }

    function fieldOf(input) {
      return input.closest(".field") || input.closest(".check-agree");
    }
    function setError(input, message) {
      var field = fieldOf(input);
      if (!field) return;
      field.classList.add("has-error");
      var slot = field.querySelector(".field-error");
      if (!slot) {
        slot = document.createElement("span");
        slot.className = "field-error";
        field.appendChild(slot);
      }
      slot.textContent = message;
      if (input.id) {
        slot.id = input.id + "-hata";
        input.setAttribute("aria-invalid", "true");
        input.setAttribute("aria-describedby", slot.id);
      }
    }
    function clearErrors() {
      $all(".has-error", form).forEach(function (field) { field.classList.remove("has-error"); });
      $all(".field-error", form).forEach(function (slot) { slot.remove(); });
      $all("[aria-invalid]", form).forEach(function (input) {
        input.removeAttribute("aria-invalid");
        input.removeAttribute("aria-describedby");
      });
      if (alertBox) {
        alertBox.hidden = true;
        alertBox.textContent = "";
      }
    }
    function valueOf(name) {
      var el = form.elements[name];
      return el ? String(el.value || "").trim() : "";
    }
    function selectedServices() {
      return $all('input[name="hizmet"]:checked', form).map(function (input) { return input.value; });
    }
    function selectedRadio(name) {
      var picked = form.querySelector('input[name="' + name + '"]:checked');
      return picked ? picked.value : "";
    }

    function validate() {
      clearErrors();
      var errors = [];
      var name = form.elements.ad;
      var email = form.elements.eposta;
      var phone = form.elements.tel;
      var message = form.elements.mesaj;
      var consent = form.elements.kvkk;
      var services = selectedServices();

      if (valueOf("ad").length < 3) {
        setError(name, "Lütfen adınızı ve soyadınızı yazın.");
        errors.push(name);
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(valueOf("eposta"))) {
        setError(email, "Geçerli bir e-posta adresi yazın.");
        errors.push(email);
      }
      if (valueOf("tel") && digits(valueOf("tel")).length < 10) {
        setError(phone, "Telefon numarasını eksiksiz yazın veya boş bırakın.");
        errors.push(phone);
      }
      if (!services.length) {
        var firstChip = $('input[name="hizmet"]', form);
        setError(firstChip, "En az bir hizmet seçin.");
        errors.push(firstChip);
      }
      if (valueOf("mesaj").length < 20) {
        setError(message, "Projenizi en az birkaç cümleyle anlatın.");
        errors.push(message);
      }
      if (!consent.checked) {
        setError(consent, "Devam etmek için KVKK aydınlatma metnini kabul edin.");
        errors.push(consent);
      }
      if (errors.length && alertBox) {
        alertBox.hidden = false;
        alertBox.textContent = "Formu göndermeden önce işaretli alanları kontrol edin.";
        errors[0].focus();
      }
      return errors.length === 0;
    }

    function payload() {
      return {
        name: valueOf("ad"),
        company: valueOf("firma"),
        email: valueOf("eposta"),
        phone: valueOf("tel"),
        services: selectedServices(),
        projectType: selectedRadio("proje_turu"),
        budget: valueOf("butce"),
        timeline: valueOf("zaman"),
        message: valueOf("mesaj"),
        consent: true,
        source: "elitx-website"
      };
    }
    function messageText(data) {
      return [
        "ELITX teklif talebi",
        "",
        "Ad Soyad: " + data.name,
        "Firma / Marka: " + (data.company || "—"),
        "E-posta: " + data.email,
        "Telefon: " + (data.phone || "—"),
        "Hizmetler: " + data.services.join(", "),
        "Proje türü: " + (data.projectType || "—"),
        "Tahmini bütçe: " + (data.budget || "—"),
        "Hedeflenen başlangıç: " + (data.timeline || "—"),
        "",
        "Proje detayları:",
        data.message
      ].join("\n");
    }

    function showSuccess(mode, data) {
      var title = $(".form-success h2", form);
      var text = $(".success-text", form);
      var mail = $("#success-mail");
      var wa = $("#success-wa");
      var subject = "ELITX teklif talebi — " + data.name;
      var letter = messageText(data);
      var mailHref = mailtoUrl(subject, letter);
      var waHref = whatsappUrl(letter);
      if (mail) mail.setAttribute("href", mailHref);
      if (wa) wa.setAttribute("href", waHref);
      if (mode === "endpoint") {
        title.textContent = "Talebiniz alındı";
        text.textContent = "Ekibimiz en kısa sürede size dönüş yapacak. İsterseniz aynı talebi e-posta veya WhatsApp ile de iletebilirsiniz.";
      } else if (mode === "fallback") {
        title.textContent = "Talebiniz hazır";
        text.textContent = "Form servisine ulaşılamadı. Talebiniz kaybolmasın diye e-posta ve WhatsApp bağlantılarını aşağıya bıraktık.";
      } else {
        title.textContent = "Talebiniz hazır";
        text.textContent = "E-posta uygulamanız açıldıysa mesajı göndermeyi unutmayın. Açılmazsa aşağıdaki düğmelerle iletebilirsiniz.";
      }
      body.hidden = true;
      success.hidden = false;
      var lead = success.querySelector("h2");
      if (lead) lead.focus();
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (form.elements.website && form.elements.website.value) {
        showSuccess("endpoint", payload());
        return;
      }
      if (!validate()) return;
      var data = payload();
      var button = $('button[type="submit"]', form);
      button.disabled = true;
      button.setAttribute("aria-busy", "true");

      var endpoint = SITE.formEndpoint;
      if (!endpoint) {
        openExternal(mailtoUrl("ELITX teklif talebi — " + data.name, messageText(data)));
        showSuccess("mailto", data);
        button.disabled = false;
        button.removeAttribute("aria-busy");
        return;
      }

      fetch(endpoint, {
        method: "POST",
        headers: { "Accept": "application/json", "Content-Type": "application/json" },
        body: JSON.stringify(data)
      }).then(function (res) {
        if (!res.ok) throw new Error("Form servisi yanıt vermedi");
        showSuccess("endpoint", data);
      }).catch(function () {
        showSuccess("fallback", data);
      }).then(function () {
        button.disabled = false;
        button.removeAttribute("aria-busy");
      });
    });

    var reset = $("#success-reset");
    if (reset) {
      reset.addEventListener("click", function () {
        success.hidden = true;
        body.hidden = false;
        var first = form.elements.ad;
        if (first) first.focus();
      });
    }
  }

  applySite();
  setupNav();
  setupReveal();
  setupCounters();
  setupFilters();
  setupFaq();
  setupForm();
  window.ELITX_READY = true;
})();
