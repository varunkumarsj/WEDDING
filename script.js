
/* =========================================================
   WEDDING INVITATION - VINAY & RANJITA
   Theme: Traditional Indian Wedding | Royal Red & Gold

   Features:
   1. Welcome Screen
   2. Wedding Music
   3. Countdown Timer
   4. Gallery Lightbox
   5. Copy Venue Address
   6. Wedding Calendar Download
   7. Falling Rose Petals
   8. Mobile Navigation
   9. Smooth Scrolling
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

  // =======================================================
  // 1. INITIALIZE ICONS
  // =======================================================

  function refreshIcons() {
    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  refreshIcons();


  // =======================================================
  // 2. WEDDING DETAILS
  // =======================================================

  const weddingDate = new Date(
    "2026-12-20T09:45:00+05:30"
  ).getTime();

  const venueAddress =
    "Hirekerur, Haveri District, Karnataka 581111, India";

  const welcomeScreen =
    document.getElementById("welcomeScreen");

  const enterButton =
    document.getElementById("enterInvitation");

  const invitationPage =
    document.getElementById("invitationPage");

  const music =
    document.getElementById("weddingMusic");

  const musicToggle =
    document.getElementById("musicToggle");


  // =======================================================
  // 3. TOAST NOTIFICATIONS
  // =======================================================

  let toastTimeout;

  function showToast(message) {

    let toast = document.getElementById("wedding-toast");

    if (!toast) {

      toast = document.createElement("div");
      toast.id = "wedding-toast";

      Object.assign(toast.style, {
        position: "fixed",
        left: "50%",
        bottom: "85px",
        transform: "translateX(-50%) translateY(15px)",
        background: "#570019",
        color: "#fff8e9",
        border: "1px solid #d6ad60",
        padding: "13px 23px",
        borderRadius: "30px",
        fontSize: "13px",
        textAlign: "center",
        zIndex: "20000",
        opacity: "0",
        transition: "opacity .3s ease, transform .3s ease",
        maxWidth: "90vw",
        boxShadow: "0 8px 25px rgba(87,0,25,.2)"
      });

      document.body.appendChild(toast);
    }

    toast.textContent = message;

    toast.style.opacity = "1";
    toast.style.transform =
      "translateX(-50%) translateY(0)";

    clearTimeout(toastTimeout);

    toastTimeout = setTimeout(() => {

      toast.style.opacity = "0";

      toast.style.transform =
        "translateX(-50%) translateY(15px)";

    }, 2500);
  }


  // =======================================================
  // 4. WEDDING MUSIC
  // =======================================================

  function updateMusicButton(isPlaying) {

    if (!musicToggle) return;

    musicToggle.innerHTML = isPlaying
      ? '<i data-lucide="pause"></i><span class="music-button-text">Pause Music</span>'
      : '<i data-lucide="music"></i><span class="music-button-text">Play Music</span>';

    musicToggle.setAttribute(
      "aria-label",
      isPlaying
        ? "Pause wedding music"
        : "Play wedding music"
    );

    refreshIcons();
  }


  async function playWeddingMusic(showError = true) {

    if (!music) return;

    try {

      await music.play();

      updateMusicButton(true);

    } catch (error) {

      updateMusicButton(false);

      console.log(
        "Wedding music could not start:",
        error
      );

      if (showError) {
        showToast("Please click Play Music to start the music.");
      }
    }
  }


  if (music) {

    music.addEventListener("play", () => {
      updateMusicButton(true);
    });

    music.addEventListener("pause", () => {
      updateMusicButton(false);
    });

    music.addEventListener("ended", () => {
      updateMusicButton(false);
    });
  }


  if (musicToggle && music) {

    musicToggle.addEventListener("click", async () => {

      if (music.paused) {

        await playWeddingMusic();

      } else {

        music.pause();

      }
    });
  }


  // =======================================================
  // 5. WELCOME SCREEN TO INVITATION PAGE
  // =======================================================

  let invitationOpened = false;

  function openInvitation() {

    if (!welcomeScreen || !invitationPage) {
      console.error(
        "Welcome screen or invitation page is missing."
      );
      return;
    }

    if (invitationOpened) return;

    invitationOpened = true;

    if (enterButton) {
      enterButton.disabled = true;
    }

    // Hide welcome screen.

    welcomeScreen.classList.add("is-hidden");
    welcomeScreen.classList.add("closed");

    welcomeScreen.setAttribute(
      "aria-hidden",
      "true"
    );

    // Display complete wedding website.

    invitationPage.classList.add("is-visible");

    invitationPage.setAttribute(
      "aria-hidden",
      "false"
    );

    document.body.classList.add("invitation-open");

    // Start page from the top.

    window.scrollTo({
      top: 0,
      behavior: "auto"
    });

    // Start falling rose petals.

    startPetalAnimation();

    // Start music after visitor interaction.

    playWeddingMusic();

    // Refresh icons.

    refreshIcons();

    // Update countdown.

    updateCountdown();
  }


  if (enterButton) {

    enterButton.addEventListener(
      "click",
      openInvitation
    );
  }


  // =======================================================
  // 6. WEDDING COUNTDOWN
  // =======================================================

  function updateCountdown() {

    const daysElement =
      document.getElementById("days");

    const hoursElement =
      document.getElementById("hours");

    const minutesElement =
      document.getElementById("minutes");

    const secondsElement =
      document.getElementById("seconds");

    const messageElement =
      document.getElementById("countdownMessage");


    if (
      !daysElement ||
      !hoursElement ||
      !minutesElement ||
      !secondsElement
    ) {
      return;
    }

    const difference = weddingDate - Date.now();


    if (difference <= 0) {

      daysElement.textContent = "00";
      hoursElement.textContent = "00";
      minutesElement.textContent = "00";
      secondsElement.textContent = "00";

      if (messageElement) {
        messageElement.textContent =
          "Today is our special day!";
      }

      return;
    }


    const days = Math.floor(
      difference / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
      (difference / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
      (difference / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
      (difference / 1000) % 60
    );


    daysElement.textContent =
      String(days).padStart(2, "0");

    hoursElement.textContent =
      String(hours).padStart(2, "0");

    minutesElement.textContent =
      String(minutes).padStart(2, "0");

    secondsElement.textContent =
      String(seconds).padStart(2, "0");


    if (messageElement) {

      messageElement.textContent =
        "Counting down to our beautiful beginning!";
    }
  }


  updateCountdown();

  setInterval(updateCountdown, 1000);


  // =======================================================
  // 7. GALLERY LIGHTBOX
  // Works with .moment-card in the latest index.html
  // =======================================================

  let lightbox =
    document.getElementById("lightbox");

  let lightboxImage =
    document.getElementById("lightboxImage");

  let closeLightbox =
    document.getElementById("closeLightbox");


  // Create lightbox automatically if it is not in HTML.

  if (!lightbox) {

    lightbox = document.createElement("div");

    lightbox.id = "lightbox";

    lightbox.innerHTML = `
      <button
        type="button"
        id="closeLightbox"
        aria-label="Close image"
      >
        &times;
      </button>

      <img
        id="lightboxImage"
        src=""
        alt="Wedding gallery image"
      >
    `;

    document.body.appendChild(lightbox);

    closeLightbox =
      lightbox.querySelector("#closeLightbox");

    lightboxImage =
      lightbox.querySelector("#lightboxImage");
  }


  // Lightbox styling.

  if (!document.getElementById("lightbox-style")) {

    const lightboxStyle =
      document.createElement("style");

    lightboxStyle.id = "lightbox-style";

    lightboxStyle.textContent = `

      #lightbox {
        position: fixed;
        inset: 0;
        z-index: 30000;

        display: flex;
        align-items: center;
        justify-content: center;

        padding: 25px;

        background: rgba(20, 0, 8, .94);

        opacity: 0;
        visibility: hidden;

        transition:
          opacity .3s ease,
          visibility .3s ease;
      }

      #lightbox.active {
        opacity: 1;
        visibility: visible;
      }

      #lightboxImage {
        display: block;

        max-width: 90%;
        max-height: 85vh;

        object-fit: contain;

        border: 2px solid #d6ad60;
        border-radius: 10px;

        box-shadow:
          0 15px 50px rgba(0,0,0,.4);
      }

      #closeLightbox {
        position: absolute;
        top: 20px;
        right: 28px;

        width: 45px;
        height: 45px;

        border: 1px solid #d6ad60;
        border-radius: 50%;

        background: #570019;
        color: #fff8e9;

        font-size: 30px;
        line-height: 1;

        cursor: pointer;
      }

      @media(max-width:600px) {
        #lightbox {
          padding: 12px;
        }

        #lightboxImage {
          max-width: 100%;
          max-height: 80vh;
        }

        #closeLightbox {
          top: 12px;
          right: 12px;
        }
      }

      @media(prefers-reduced-motion:reduce) {
        #lightbox {
          transition: none;
        }
      }

    `;

    document.head.appendChild(lightboxStyle);
  }


  function openGalleryImage(source, alt) {

    if (!lightbox || !lightboxImage || !source) {
      return;
    }

    lightboxImage.src = source;

    lightboxImage.alt =
      alt || "Wedding gallery image";

    lightbox.classList.add("active");

    lightbox.setAttribute(
      "aria-hidden",
      "false"
    );

    document.body.style.overflow = "hidden";

    if (closeLightbox) {
      closeLightbox.focus();
    }
  }


  function hideGalleryImage() {

    if (!lightbox || !lightboxImage) return;

    lightbox.classList.remove("active");

    lightbox.setAttribute(
      "aria-hidden",
      "true"
    );

    lightboxImage.src = "";

    document.body.style.overflow = "";
  }


  // Support both existing gallery class names.

  document.querySelectorAll(
    ".moment-card, .gallery-item"
  ).forEach((item) => {

    item.style.cursor = "pointer";

    item.addEventListener("click", () => {

      const image = item.querySelector("img");

      if (!image) return;

      const source =
        item.dataset.image ||
        image.currentSrc ||
        image.src;

      openGalleryImage(
        source,
        image.alt
      );
    });
  });


  if (closeLightbox) {

    closeLightbox.addEventListener(
      "click",
      hideGalleryImage
    );
  }


  if (lightbox) {

    lightbox.addEventListener("click", (event) => {

      if (event.target === lightbox) {
        hideGalleryImage();
      }
    });
  }


  document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {
      hideGalleryImage();
    }
  });


  // =======================================================
  // 8. COPY WEDDING VENUE ADDRESS
  // =======================================================

  const copyAddressButton =
    document.getElementById("copyAddress");

  async function copyText(text) {

    if (navigator.clipboard && window.isSecureContext) {

      await navigator.clipboard.writeText(text);

      return true;
    }

    // Fallback for browsers without Clipboard API.

    const temporaryInput =
      document.createElement("textarea");

    temporaryInput.value = text;

    temporaryInput.style.position = "fixed";
    temporaryInput.style.opacity = "0";

    document.body.appendChild(temporaryInput);

    temporaryInput.select();

    const copied =
      document.execCommand("copy");

    temporaryInput.remove();

    if (!copied) {
      throw new Error("Copy operation failed.");
    }

    return true;
  }


  if (copyAddressButton) {

    copyAddressButton.addEventListener(
      "click",
      async () => {

        try {

          await copyText(venueAddress);

          showToast(
            "Venue address copied successfully!"
          );

          copyAddressButton.innerHTML =
            '<i data-lucide="check"></i> Copied';

          refreshIcons();

          setTimeout(() => {

            copyAddressButton.innerHTML =
              '<i data-lucide="copy"></i> Copy Address';

            refreshIcons();

          }, 2000);

        } catch (error) {

          console.error(error);

          window.prompt(
            "Copy the wedding venue address:",
            venueAddress
          );
        }
      }
    );
  }


  // =======================================================
  // 9. WEDDING CALENDAR DOWNLOAD
  // =======================================================

  function createCalendarFile() {

    const timestamp = new Date()
      .toISOString()
      .replace(/[-:]/g, "")
      .replace(/\.\d{3}/, "");


    const events = [

      {
        uid: "vinay-ranjita-reception-2026@example.com",
        start: "20261219T140000Z",
        end: "20261219T153000Z",
        title: "Reception and Aarathakshate - Vinay & Ranjita",
        description:
          "Reception and Aarathakshate celebration."
      },

      {
        uid: "vinay-ranjita-wedding-2026@example.com",
        start: "20261220T041500Z",
        end: "20261220T050000Z",
        title: "Wedding Ceremony - Vinay & Ranjita",
        description:
          "Wedding ceremony at Makara Lagna."
      },

      {
        uid: "vinay-ranjita-abhijit-2026@example.com",
        start: "20261220T063000Z",
        end: "20261220T064900Z",
        title: "Abhijit Lagna - Vinay & Ranjita",
        description:
          "Auspicious Muhurtha followed by Bhojana."
      }

    ];


    function escapeICS(value) {

      return value
        .replace(/\\/g, "\\\\")
        .replace(/,/g, "\\,")
        .replace(/;/g, "\\;")
        .replace(/\n/g, "\\n");
    }


    const calendarEvents = events.map((event) => {

      return [

        "BEGIN:VEVENT",
        `UID:${event.uid}`,
        `DTSTAMP:${timestamp}`,
        `DTSTART:${event.start}`,
        `DTEND:${event.end}`,
        `SUMMARY:${escapeICS(event.title)}`,
        `DESCRIPTION:${escapeICS(event.description)}`,
        `LOCATION:${escapeICS(venueAddress)}`,
        "END:VEVENT"

      ].join("\r\n");

    });


    const calendarContent = [

      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Vinay and Ranjita//Wedding Invitation//EN",
      "CALSCALE:GREGORIAN",
      "METHOD:PUBLISH",
      ...calendarEvents,
      "END:VCALENDAR"

    ].join("\r\n");


    const blob = new Blob(
      [calendarContent],
      {
        type: "text/calendar;charset=utf-8"
      }
    );


    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;

    link.download =
      "Vinay-Ranjita-Wedding.ics";

    document.body.appendChild(link);

    link.click();

    link.remove();

    setTimeout(() => {
      URL.revokeObjectURL(url);
    }, 1500);

    showToast(
      "Wedding calendar downloaded successfully!"
    );
  }


  const calendarButton =
    document.getElementById("calendarBtn");

  if (calendarButton) {

    calendarButton.addEventListener(
      "click",
      createCalendarFile
    );
  }


  // =======================================================
  // 10. FALLING ROSE PETALS
  // Start only after opening the invitation.
  // =======================================================

  let petalInterval = null;

  function startPetalAnimation() {

    if (petalInterval) return;

    if (
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
    ) {
      return;
    }


    let container =
      document.getElementById("petalContainer") ||
      document.getElementById("petal-container");


    if (!container) {

      container = document.createElement("div");

      container.id = "petalContainer";

      invitationPage.appendChild(container);
    }


    // Avoid adding duplicate styles.

    if (!document.getElementById("petal-animation-style")) {

      const style = document.createElement("style");

      style.id = "petal-animation-style";

      style.textContent = `

        #petalContainer,
        #petal-container {
          position: fixed;
          inset: 0;
          overflow: hidden;
          pointer-events: none;
          z-index: 45;
        }

        .falling-petal {
          position: absolute;
          top: -35px;

          width: 13px;
          height: 19px;

          border-radius: 80% 0 80% 0;

          background: linear-gradient(
            135deg,
            #ff8ca8,
            #c9184a,
            #800f2f
          );

          opacity: .8;

          animation: petalFall linear forwards;

          will-change: transform;
        }

        @keyframes petalFall {

          0% {
            transform:
              translate3d(0, -5vh, 0)
              rotate(0deg);
            opacity: 0;
          }

          10% {
            opacity: .85;
          }

          50% {
            transform:
              translate3d(55px, 50vh, 0)
              rotate(220deg);
          }

          100% {
            transform:
              translate3d(-35px, 110vh, 0)
              rotate(480deg);
            opacity: 0;
          }
        }

      `;

      document.head.appendChild(style);
    }


    function createPetal() {

      // Keep the number of petals reasonable.

      if (container.childElementCount > 35) {
        return;
      }

      const petal =
        document.createElement("span");

      petal.className = "falling-petal";

      petal.style.left =
        Math.random() * 100 + "vw";

      const duration =
        7 + Math.random() * 7;

      petal.style.animationDuration =
        duration + "s";

      const size =
        9 + Math.random() * 10;

      petal.style.width =
        size + "px";

      petal.style.height =
        size * 1.4 + "px";

      container.appendChild(petal);

      setTimeout(() => {
        petal.remove();
      }, duration * 1000 + 500);
    }


    // Create a few petals immediately.

    for (let i = 0; i < 8; i++) {
      setTimeout(createPetal, i * 250);
    }

    // Continue creating petals.

    petalInterval = setInterval(
      createPetal,
      650
    );
  }


  // =======================================================
  // 11. MOBILE NAVIGATION
  // =======================================================

  const mobileMenuButton =
    document.getElementById("mobileMenuButton");

  const mobileMenu =
    document.getElementById("mobileMenu");


  function closeMobileMenu() {

    if (!mobileMenu || !mobileMenuButton) return;

    mobileMenu.classList.remove("active");

    mobileMenuButton.setAttribute(
      "aria-expanded",
      "false"
    );

    mobileMenuButton.setAttribute(
      "aria-label",
      "Open navigation menu"
    );

    mobileMenuButton.innerHTML =
      '<i data-lucide="menu"></i>';

    refreshIcons();
  }


  if (mobileMenuButton && mobileMenu) {

    mobileMenuButton.addEventListener("click", () => {

      const isOpen =
        mobileMenu.classList.toggle("active");

      mobileMenuButton.setAttribute(
        "aria-expanded",
        String(isOpen)
      );

      mobileMenuButton.setAttribute(
        "aria-label",
        isOpen
          ? "Close navigation menu"
          : "Open navigation menu"
      );

      mobileMenuButton.innerHTML = isOpen
        ? '<i data-lucide="x"></i>'
        : '<i data-lucide="menu"></i>';

      refreshIcons();
    });


    mobileMenu.querySelectorAll("a").forEach((link) => {

      link.addEventListener("click", () => {
        closeMobileMenu();
      });
    });


    document.addEventListener("click", (event) => {

      const clickedInsideMenu =
        mobileMenu.contains(event.target);

      const clickedMenuButton =
        mobileMenuButton.contains(event.target);

      if (
        !clickedInsideMenu &&
        !clickedMenuButton
      ) {
        closeMobileMenu();
      }
    });
  }


  // =======================================================
  // 12. SMOOTH NAVIGATION
  // =======================================================

  document.querySelectorAll(
    'a[href^="#"]'
  ).forEach((link) => {

    link.addEventListener("click", (event) => {

      const targetId =
        link.getAttribute("href");

      if (!targetId || targetId === "#") {
        return;
      }

      const target =
        document.querySelector(targetId);

      if (!target) return;

      event.preventDefault();

      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    });
  });


  // =======================================================
  // 13. INITIAL PAGE SETUP
  // =======================================================

  // Show welcome screen first.

  if (welcomeScreen) {

    welcomeScreen.classList.remove("is-hidden");
    welcomeScreen.classList.remove("closed");

    welcomeScreen.setAttribute(
      "aria-hidden",
      "false"
    );
  }


  // Keep invitation page hidden initially.

  if (invitationPage) {

    invitationPage.classList.remove("is-visible");

    invitationPage.setAttribute(
      "aria-hidden",
      "true"
    );
  }


  // Do not autoplay music before user interaction.

  if (music) {

    music.pause();

    music.currentTime = 0;
  }


  // Initial button and icon states.

  updateMusicButton(false);

  closeMobileMenu();

  refreshIcons();


  console.log(
    "Vinay & Ranjita Wedding Website Initialized Successfully!"
  );

});
