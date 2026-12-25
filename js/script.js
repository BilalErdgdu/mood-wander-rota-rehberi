/* ==========================================================================
   Mood & Wander - Rota Rehberi | Harici JavaScript Dosyası
   Öğrenci: Bilal Erdoğdu (25151513020)
   Özellikler:
     1. Koyu / Aydınlık tema değiştirme (localStorage)
     2. Mobil hamburger menü kontrolü
     3. Kategori, bütçe, vize, arama ve sıralama filtreleme
     4. Şehir detay modal penceresi (ESC ve dış tıklama ile kapanma)
     5. Favori şehirleri kaydetme (localStorage)
     6. Seyahat hazırlık kontrol listesi ilerleme göstergesi
     7. İletişim ve şehir öneri formu doğrulama
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  // Şehirlerin ayrıntılı gezi planı verileri
  const CITY_DATA = {
    belgrad: {
      title: "Belgrad",
      country: "Sırbistan • Vizesiz",
      weather: "8°C | Yağmurlu ve Serin",
      budget: "Ekonomik",
      image: "../images/belgrad.svg",
      alt: "Belgrad Kalemegdan Kalesi ve Tuna Nehri illüstrasyonu",
      day1: "Kalemegdan Kalesi, Pobednik Anıtı ve Knez Mihailova Caddesi yürüyüşü.",
      day2: "Skadarlija nostaljik sokakları, Nikola Tesla Müzesi ve Tuna kıyısında kahve.",
      tip: "Yağmurlu günler için su geçirmez ayakkabı ve hafif bir şemsiye almayı unutma."
    },
    saraybosna: {
      title: "Saraybosna",
      country: "Bosna-Hersek • Vizesiz",
      weather: "5°C | Sisli ve Kapalı",
      budget: "Çok Ekonomik",
      image: "../images/saraybosna.svg",
      alt: "Saraybosna Başçarşı, Sebil ve dağ manzarası illüstrasyonu",
      day1: "Başçarşı, Sebil, Gazi Hüsrev Bey Camii ve Latin Köprüsü turu.",
      day2: "Vrelo Bosne doğa parkı yürüyüşü ve geleneksel Boşnak kahvesi molası.",
      tip: "Mevsim serin geçtiğinden katmanlı giyinmek oldukça rahattır."
    },
    atina: {
      title: "Atina",
      country: "Yunanistan • Vizeli",
      weather: "24°C | Güneşli ve Açık",
      budget: "Orta",
      image: "../images/atina.svg",
      alt: "Atina Akropolis ve Parthenon illüstrasyonu",
      day1: "Akropolis, Parthenon, Akropolis Müzesi ve Plaka sokakları.",
      day2: "Syntagma Meydanı, Monastiraki Bit Pazarı ve sahil yürüyüşü.",
      tip: "Akropolis ziyareti için sabah erken saatleri tercih ederek kalabalıktan kaçınabilirsin."
    },
    dubai: {
      title: "Dubai",
      country: "Birleşik Arap Emirlikleri • Vizesiz",
      weather: "35°C | Çöl Güneşi",
      budget: "Lüks / Pahalı",
      image: "../images/dubai.svg",
      alt: "Dubai gökdelenleri ve Burj Khalifa illüstrasyonu",
      day1: "Burj Khalifa seyir terası, Dubai Mall ve akşam çeşme gösterisi.",
      day2: "Çöl safarisi, Palm Jumeirah ve Dubai Marina gezisi.",
      tip: "Gündüzleri güneşten korunmak için şapka ve bol su bulundur."
    },
    paris: {
      title: "Paris",
      country: "Fransa • Vizeli",
      weather: "12°C | Bulutlu ve Romantik",
      budget: "Pahalı",
      image: "../images/paris.svg",
      alt: "Paris Eyfel Kulesi ve Seine Nehri illüstrasyonu",
      day1: "Eyfel Kulesi, Champ de Mars ve Louvre Müzesi.",
      day2: "Şanzelize Caddesi, Montmartre Tepesi ve Seine Nehri tekne turu.",
      tip: "Müzeler için biletleri önceden çevrimiçi almak sıra süresini ciddi ölçüde kısaltır."
    },
    maldivler: {
      title: "Maldivler",
      country: "Maldivler • Vizesiz",
      weather: "30°C | Tropikal Güneş",
      budget: "Lüks / Çok Pahalı",
      image: "../images/maldivler.svg",
      alt: "Maldivler turkuaz lagün ve su üstü villaları illüstrasyonu",
      day1: "Su üstü villasına yerleşme, şnorkelle dalış ve lagün keşfi.",
      day2: "Gün batımı tekne turu ve okyanus kıyısında akşam yemeği.",
      tip: "Mercan dostu güneş kremi kullanarak deniz ekosistemini koruyabilirsin."
    },
    prag: {
      title: "Prag",
      country: "Çekya • Vizeli",
      weather: "9°C | Kapalı ve Masalsı",
      budget: "Orta",
      image: "../images/prag.svg",
      alt: "Prag Karl Köprüsü ve gotik kuleler illüstrasyonu",
      day1: "Karl Köprüsü, Eski Şehir Meydanı ve Astronomik Saat Kulesi.",
      day2: "Prag Kalesi, Aziz Vitus Katedrali ve Vltava Nehri kıyısı.",
      tip: "Tarihi merkez yürüyerek gezmek için çok uygundur; rahat yürüyüş ayakkabısı seç."
    },
    kapadokya: {
      title: "Kapadokya",
      country: "Türkiye • Vizesiz (Yurt İçi)",
      weather: "20°C | Güneşli ve Rüzgârlı",
      budget: "Orta",
      image: "../images/kapadokya.svg",
      alt: "Kapadokya sıcak hava balonları ve peri bacaları illüstrasyonu",
      day1: "Gün doğumu sıcak hava balonu izleme, Göreme Açık Hava Müzesi ve Paşabağ.",
      day2: "Derinkuyu Yeraltı Şehri, Uçhisar Kalesi ve gün batımı vadisi.",
      tip: "Balon kalkış saatlerinde sabah serin olacağından rüzgârlık götürmek iyi olur."
    }
  };

  /* ------------------------------------------------------------------------
     1. Tema Değiştirme (Aydınlık / Koyu)
     ------------------------------------------------------------------------ */
  const themeBtn = document.getElementById("themeToggle");
  const savedTheme = localStorage.getItem("mw-theme") || "light";
  document.documentElement.setAttribute("data-theme", savedTheme);

  const updateThemeButton = (theme) => {
    if (!themeBtn) return;
    themeBtn.textContent = theme === "dark" ? "☀️ Açık Tema" : "🌙 Koyu Tema";
    themeBtn.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
  };

  updateThemeButton(savedTheme);

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("mw-theme", next);
      updateThemeButton(next);
    });
  }

  /* ------------------------------------------------------------------------
     2. Mobil Hamburger Menü
     ------------------------------------------------------------------------ */
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
  }

  /* ------------------------------------------------------------------------
     3. Keşfet Sayfası: Filtreleme, Arama, Sıralama ve Favoriler
     ------------------------------------------------------------------------ */
  const cityGrid = document.getElementById("cityGrid");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const searchInput = document.getElementById("searchCity");
  const visaSelect = document.getElementById("visaFilter");
  const sortSelect = document.getElementById("sortCities");
  const resetBtn = document.getElementById("resetFilters");
  const resultsCount = document.getElementById("resultsCount");
  const emptyState = document.getElementById("emptyState");

  let activeFilter = "all";
  let favorites = JSON.parse(localStorage.getItem("mw-favorites") || "[]");

  // URL parametresi ile ana sayfadan gelen filtre (örn: kesfet.html?mod=yagmurlu)
  const params = new URLSearchParams(window.location.search);
  const urlMod = params.get("mod");
  if (urlMod && filterButtons.length) {
    activeFilter = urlMod;
    filterButtons.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.filter === urlMod);
    });
  }

  const updateFavoriteButtons = () => {
    document.querySelectorAll(".fav-toggle").forEach((btn) => {
      const cityId = btn.dataset.city;
      const saved = favorites.includes(cityId);
      btn.classList.toggle("saved", saved);
      btn.textContent = saved ? "♥ Favoride" : "♡ Favori";
      btn.setAttribute("aria-pressed", saved ? "true" : "false");
    });
  };

  const applyFilters = () => {
    if (!cityGrid) return;
    const cards = Array.from(cityGrid.querySelectorAll(".city-card"));
    const query = (searchInput?.value || "").trim().toLocaleLowerCase("tr");
    const visa = visaSelect?.value || "all";

    let visibleCount = 0;
    cards.forEach((card) => {
      const categories = (card.dataset.category || "").split(" ");
      const cardVisa = card.dataset.visa || "";
      const cityId = card.dataset.city || "";
      const cardText = card.textContent.toLocaleLowerCase("tr");

      const matchesMood =
        activeFilter === "all" ||
        (activeFilter === "favori" ? favorites.includes(cityId) : categories.includes(activeFilter));
      const matchesSearch = !query || cardText.includes(query);
      const matchesVisa = visa === "all" || cardVisa === visa;

      const show = matchesMood && matchesSearch && matchesVisa;
      card.classList.toggle("hidden", !show);
      if (show) visibleCount++;
    });

    if (resultsCount) {
      resultsCount.textContent = `${visibleCount} rota listeleniyor`;
    }
    if (emptyState) {
      emptyState.classList.toggle("show", visibleCount === 0);
    }
  };

  const applySort = () => {
    if (!cityGrid || !sortSelect) return;
    const cards = Array.from(cityGrid.querySelectorAll(".city-card"));
    const mode = sortSelect.value;

    cards.sort((a, b) => {
      if (mode === "price-asc") {
        return Number(a.dataset.price) - Number(b.dataset.price);
      }
      if (mode === "price-desc") {
        return Number(b.dataset.price) - Number(a.dataset.price);
      }
      if (mode === "name-asc") {
        return a.dataset.name.localeCompare(b.dataset.name, "tr");
      }
      return 0;
    });

    cards.forEach((card) => cityGrid.appendChild(card));
  };

  if (cityGrid) {
    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeFilter = btn.dataset.filter;
        filterButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        applyFilters();
      });
    });

    searchInput?.addEventListener("input", applyFilters);
    visaSelect?.addEventListener("change", applyFilters);
    sortSelect?.addEventListener("change", () => {
      applySort();
      applyFilters();
    });

    resetBtn?.addEventListener("click", () => {
      activeFilter = "all";
      if (searchInput) searchInput.value = "";
      if (visaSelect) visaSelect.value = "all";
      if (sortSelect) sortSelect.value = "default";
      filterButtons.forEach((b) => b.classList.toggle("active", b.dataset.filter === "all"));
      applyFilters();
    });

    // Favori butonları (event delegation)
    cityGrid.addEventListener("click", (event) => {
      const favBtn = event.target.closest(".fav-toggle");
      if (favBtn) {
        event.stopPropagation();
        const id = favBtn.dataset.city;
        if (favorites.includes(id)) {
          favorites = favorites.filter((item) => item !== id);
        } else {
          favorites.push(id);
        }
        localStorage.setItem("mw-favorites", JSON.stringify(favorites));
        updateFavoriteButtons();
        applyFilters();
        return;
      }

      const detailBtn = event.target.closest(".open-detail");
      if (detailBtn) {
        openCityModal(detailBtn.dataset.city);
      }
    });

    updateFavoriteButtons();
    applyFilters();
  }

  /* ------------------------------------------------------------------------
     4. Modal Pencere (Şehir Detayları)
     ------------------------------------------------------------------------ */
  const modal = document.getElementById("cityModal");
  const closeModalBtn = document.getElementById("closeModal");

  const openCityModal = (cityId) => {
    const info = CITY_DATA[cityId];
    if (!modal || !info) return;

    document.getElementById("modalTitle").textContent = info.title;
    document.getElementById("modalCountry").textContent = `${info.country} • Bütçe: ${info.budget}`;
    document.getElementById("modalWeather").textContent = info.weather;
    const modalImg = document.getElementById("modalImage");
    modalImg.src = info.image;
    modalImg.alt = info.alt;
    document.getElementById("modalDay1").textContent = info.day1;
    document.getElementById("modalDay2").textContent = info.day2;
    document.getElementById("modalTip").textContent = info.tip;

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    closeModalBtn?.focus();
  };

  const closeCityModal = () => {
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  };

  closeModalBtn?.addEventListener("click", closeCityModal);
  modal?.addEventListener("click", (event) => {
    if (event.target === modal) closeCityModal();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeCityModal();
  });

  /* ------------------------------------------------------------------------
     5. Rehber Sayfası: Hazırlık Kontrol Listesi İlerlemesi
     ------------------------------------------------------------------------ */
  const checklist = document.getElementById("packingChecklist");
  const progressText = document.getElementById("packingProgress");

  if (checklist && progressText) {
    const checkboxes = checklist.querySelectorAll('input[type="checkbox"]');
    const updateProgress = () => {
      const checked = checklist.querySelectorAll('input[type="checkbox"]:checked').length;
      progressText.textContent = `Hazırlık durumu: ${checked} / ${checkboxes.length} tamamlandı`;
    };
    checkboxes.forEach((box) => box.addEventListener("change", updateProgress));
    updateProgress();
  }

  /* ------------------------------------------------------------------------
     6. İletişim & Şehir Öner Formu Doğrulama
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById("suggestForm");
  const formFeedback = document.getElementById("formFeedback");

  if (contactForm && formFeedback) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      if (!contactForm.checkValidity()) {
        formFeedback.className = "form-feedback show-error";
        formFeedback.textContent = "Lütfen zorunlu alanları doğru biçimde doldurunuz.";
        contactForm.reportValidity();
        return;
      }

      const name = document.getElementById("fullName").value.trim();
      const city = document.getElementById("suggestedCity").value.trim();

      formFeedback.className = "form-feedback show-success";
      formFeedback.textContent = `Teşekkürler ${name}! "${city}" önerin başarıyla kaydedildi (demo gönderimi).`;
      contactForm.reset();
    });
  }
});
