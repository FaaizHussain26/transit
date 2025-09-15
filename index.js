window.addEventListener("DOMContentLoaded", () => {
    // ✅ Smooth scroll
    const lenis = new Lenis();
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
  
    // ✅ Register GSAP plugin
    gsap.registerPlugin(ScrollTrigger);
  
    // ✅ Split once
    const typeSplit = new SplitType("[text-split]", {
      types: "words, chars",
      tagName: "span"
    });
  
    // ✅ ScrollTrigger helper
    function createScrollTrigger(triggerElement, timeline) {
      ScrollTrigger.create({
        trigger: triggerElement,
        start: "top bottom",
        onLeaveBack: () => timeline.progress(0).pause()
      });
      ScrollTrigger.create({
        trigger: triggerElement,
        start: "top 60%",
        onEnter: () => timeline.play()
      });
    }
  
    // ✅ Define animations
  
    // Wavy
    document.querySelectorAll("[text-wavy]").forEach(el => {
      const tl = gsap.timeline({ paused: true });
      tl.from(el.querySelectorAll(".char"), {
        y: -20, opacity: 0,
        duration: 0.8,
        ease: "elastic.out(1,0.3)",
        stagger: { amount: 1 }
      });
      createScrollTrigger(el, tl);
    });
  
    // Zoom in
    document.querySelectorAll("[text-zoom-in]").forEach(el => {
      const tl = gsap.timeline({ paused: true });
      tl.from(el.querySelectorAll(".word"), {
        scale: 0.5, opacity: 0,
        duration: 0.5,
        ease: "back.out(1.7)",
        stagger: 0.1
      });
      createScrollTrigger(el, tl);
    });
  
    // Flip in
    document.querySelectorAll("[text-flip-in]").forEach(el => {
      const tl = gsap.timeline({ paused: true });
      tl.from(el.querySelectorAll(".char"), {
        rotationY: -90, opacity: 0,
        transformOrigin: "50% 50% -50",
        duration: 0.8,
        ease: "back.out(1.7)",
        stagger: { amount: 0.6 }
      });
      createScrollTrigger(el, tl);
    });
  
    // Fade slide left
    document.querySelectorAll("[text-fade-slide-left]").forEach(el => {
      const tl = gsap.timeline({ paused: true });
      tl.from(el.querySelectorAll(".word"), {
        x: 50, autoAlpha: 0,
        duration: 1,
        ease: "power3.out",
        stagger: 0.2
      });
      createScrollTrigger(el, tl);
    });
  
    // Pop up
    document.querySelectorAll("[text-pop-up]").forEach(el => {
      const tl = gsap.timeline({ paused: true });
      tl.from(el.querySelectorAll(".char"), {
        scale: 0, opacity: 0, rotation: 90,
        duration: 0.6,
        ease: "back.out(2.5)",
        stagger: { from: "end", amount: 0.5 }
      });
      createScrollTrigger(el, tl);
    });
  
    // Fly in left
    document.querySelectorAll("[text-fly-in-left]").forEach(el => {
      const tl = gsap.timeline({ paused: true });
      tl.from(el.querySelectorAll(".char"), {
        xPercent: -100, opacity: 0,
        duration: 0.3,
        ease: "power3.out",
        stagger: 0.02
      });
      createScrollTrigger(el, tl);
    });
  
    // Tracking in
    document.querySelectorAll("[text-tracking-in]").forEach(el => {
      const tl = gsap.timeline({ paused: true });
      tl.from(el.querySelectorAll(".char"), {
        letterSpacing: "0.5em",
        opacity: 0,
        duration: 0.4,
        ease: "power3.out",
        stagger: 0.03
      });
      createScrollTrigger(el, tl);
    });
  
    // Color flip
    document.querySelectorAll("[text-color-flip]").forEach(el => {
      const tl = gsap.timeline({ paused: true });
      tl.from(el.querySelectorAll(".char"), {
        color: "transparent",
        backgroundColor: "#fff",
        duration: 0.2,
        ease: "ease",
        stagger: 0.1
      });
      createScrollTrigger(el, tl);
    });
  
    // Rotate fade in
    document.querySelectorAll("[text-rotate-fade-in]").forEach(el => {
      const tl = gsap.timeline({ paused: true });
      tl.from(el.querySelectorAll(".char"), {
        rotation: -90, opacity: 0,
        transformOrigin: "0% 50%",
        duration: 0.6,
        ease: "back.out(2)",
        stagger: 0.03
      });
      createScrollTrigger(el, tl);
    });
  
    // Code typing
    document.querySelectorAll("[text-code-typing]").forEach(el => {
      const chars = el.querySelectorAll(".char");
      const tl = gsap.timeline({ paused: true });
      const possibleChars = "+/0._[]-@£$%&*()".split("");
      chars.forEach((char, i) => {
        const orig = char.textContent;
        const randDur = gsap.utils.random(0.5, 1.5);
        tl.to(char, {
          duration: 0.1,
          repeat: Math.floor(randDur / 0.1) - 1,
          repeatDelay: 0.05,
          onRepeat: () => {
            char.textContent = possibleChars[Math.floor(Math.random() * possibleChars.length)];
          },
          onComplete: () => {
            char.textContent = orig;
          }
        }, i * 0.05);
      });
      createScrollTrigger(el, tl);
    });
  
    // ✅ Reveal text when ready
    gsap.set("[text-split]", { opacity: 1 });
  });


  document.getElementById("pickup-2").addEventListener("input", function () {
    const inputValue = this.value;
    console.log("Input value:", inputValue);
});


function attachAutocomplete(inputId) {
    const input = document.getElementById(inputId);
    if (!input) return;
  
    const autocomplete = new google.maps.places.Autocomplete(input, {
      types: ["geocode"],
      componentRestrictions: { country: "uk" },
    });
  
    autocomplete.addListener("place_changed", function () {
      const place = autocomplete.getPlace();
      console.log(`Selected from ${inputId}:`, place.formatted_address || input.value);
    });
  
    input.addEventListener("input", function () {
      console.log(`Typed in ${inputId}:`, input.value);
    });
  }
  
  function initAutocomplete() {
    attachAutocomplete("pickup-2");
    attachAutocomplete("dropoff-2");
  
    document.querySelectorAll(".stop-field").forEach((field) => {
      attachAutocomplete(field.id);
    });
  }
  
  function renumberStops() {
    const stopWrappers = document.querySelectorAll(".stop-wrapper");
    stopWrappers.forEach((wrapper, index) => {
      const input = wrapper.querySelector("input.stop-field");
      input.id = `stop-${index + 1}`;
      input.name = `stop-${index + 1}`;
      input.placeholder = `Stop ${index + 1}`;
      attachAutocomplete(input.id);
    });
  }
  
  function updateAddStopButtonState() {
    const stopCount = document.querySelectorAll(".stop-wrapper").length;
    const addBtn = document.getElementById("add-stop");
    if (addBtn) {
      addBtn.disabled = stopCount >= 5;
      addBtn.textContent = stopCount >= 5 ? "Max 5 Stops Reached" : "Add Stop";
    }
  }
  
  function createStopField() {
    const stopCount = document.querySelectorAll(".stop-wrapper").length;
    if (stopCount >= 5) return;
  
    const stopsContainer = document.getElementById("stops-container");
    if (!stopsContainer) return;
  
    const stopWrapper = document.createElement("div");
    stopWrapper.classList.add("stop-wrapper");
  
    const stopInput = document.createElement("input");
    stopInput.type = "text";
    stopInput.classList.add("stop-field", "fc-input", "w-input");
    stopInput.placeholder = `Stop ${stopCount + 1}`;
    stopInput.id = `stop-${stopCount + 1}`;
    stopInput.name = `stop-${stopCount + 1}`;
  
    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.textContent = "x";
    removeBtn.classList.add("remove-stop");
    removeBtn.onclick = function () {
      stopWrapper.remove();
      renumberStops();
      updateAddStopButtonState();
    };
  
    stopWrapper.appendChild(stopInput);
    stopWrapper.appendChild(removeBtn);
    stopsContainer.appendChild(stopWrapper);
  
    attachAutocomplete(stopInput.id);
    updateAddStopButtonState();
  }
  
  document.addEventListener("DOMContentLoaded", function () {
    if (typeof google !== "undefined") {
      initAutocomplete();
    } else {
      console.error("Google Maps API not loaded.");
    }
  
    const addStopBtn = document.getElementById("add-stop");
    if (addStopBtn) {
      addStopBtn.addEventListener("click", createStopField);
    }
  
    const submitBtn = document.getElementById("submit");
    if (submitBtn) {
      submitBtn.addEventListener("click", function (e) {
        e.preventDefault();
  
        const pickup = document.getElementById("pickup-2")?.value.trim();
        const dropoff = document.getElementById("dropoff-2")?.value.trim();
        const datetime = document.getElementById("datetime")?.value.trim();
        const email = document.getElementById("email-2")?.value.trim();
  
        if (!pickup || !dropoff) {
          alert("Please enter both pickup and dropoff locations.");
          return;
        }
        if (!datetime) {
          alert("Please select Date & time.");
          return;
        }
  
        const stops = Array.from(document.querySelectorAll(".stop-field"))
          .map((input) => input.value.trim())
          .filter((val) => val);
  
        const pickupEncoded = encodeURIComponent(pickup);
        const dropoffEncoded = encodeURIComponent(dropoff);
        const stopsEncoded = stops.map(encodeURIComponent).join("|");
        const datetimeEncoded = datetime ? `&datetime=${encodeURIComponent(datetime)}` : "";
        const emailEncoded = email ? `&email=${encodeURIComponent(email)}` : "";
  
        const baseUrl = "https://turbo-transit.netlify.app/";
        const redirectUrl = stops.length
          ? `${baseUrl}/?from=${pickupEncoded}&to=${dropoffEncoded}&stops=${stopsEncoded}${datetimeEncoded}${emailEncoded}`
          : `${baseUrl}/?from=${pickupEncoded}&to=${dropoffEncoded}${datetimeEncoded}${emailEncoded}`;
  
        console.log("Redirecting to:", redirectUrl);
        window.location.href = redirectUrl;
      });
    }
  });
  document.getElementById("datetime").addEventListener("change", function() {
    const selected = new Date(this.value);
    const day = selected.getDay(); // Sunday - 0, Monday - 1, ..., Saturday - 6
    const hours = selected.getHours();
  
    // Allow only Monday (1) to Friday (5)
    if (day < 1 || day > 5 || hours < 8 || hours >= 17) {
        alert("Please select a time between 8AM and 5PM, Monday to Friday.");
        this.value = "";
    }
  });