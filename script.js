document.addEventListener("DOMContentLoaded", function () {
        const navItems = Array.from(document.querySelectorAll(".nav-item"));
        const sections = Array.from(
          document.querySelectorAll(".screen-section")
        );
        const indicator = document.getElementById("navIndicator");

        // position nav indicator under active item
        function updateIndicator(index) {
          const nav = document.querySelector(".bottom-nav");
          const item = navItems[index];
          if (!item) return;
          // compute translation in px (indicator width equals each slot)
          const navRect = nav.getBoundingClientRect();
          const slotWidth = (navRect.width - 16) / navItems.length; // 8px padding both sides
          const x = 8 + slotWidth * index;
          indicator.style.transform = `translateX(${x}px)`;
          indicator.style.width = slotWidth + "px";
        }

        function activateSection(index) {
          navItems.forEach((item, i) => {
            item.classList.toggle("active", i === index);
          });

          sections.forEach((section, i) => {
            section.classList.toggle("active", i === index);
          });

          updateIndicator(index);
        }

        // initialize
        updateIndicator(0);

        navItems.forEach((item, index) => {
          item.addEventListener("click", () => {
            activateSection(index);
          });
          item.addEventListener("keyup", (e) => {
            if (e.key === "Enter" || e.key === " ") activateSection(index);
          });
        });

        // Swipe support (touch)
        let touchStartX = 0;
        let touchEndX = 0;
        const phoneScreen = document.querySelector(".phone-screen");

        phoneScreen.addEventListener(
          "touchstart",
          (e) => {
            touchStartX = e.changedTouches[0].screenX;
          },
          { passive: true }
        );

        phoneScreen.addEventListener(
          "touchend",
          (e) => {
            touchEndX = e.changedTouches[0].screenX;
            handleSwipe();
          },
          { passive: true }
        );

        function handleSwipe() {
          const currentIndex = navItems.findIndex((item) =>
            item.classList.contains("active")
          );
          let newIndex = currentIndex;

          if (touchEndX < touchStartX - 50) {
            newIndex = Math.min(currentIndex + 1, navItems.length - 1);
          } else if (touchEndX > touchStartX + 50) {
            newIndex = Math.max(currentIndex - 1, 0);
          }

          if (newIndex !== currentIndex) {
            activateSection(newIndex);
          }
        }

        // keyboard accessibility: left/right arrows to navigate when focus inside phone
        document.addEventListener("keydown", (e) => {
          if (["ArrowLeft", "ArrowRight"].includes(e.key)) {
            const currentIndex = navItems.findIndex((item) =>
              item.classList.contains("active")
            );
            if (e.key === "ArrowLeft")
              activateSection(Math.max(0, currentIndex - 1));
            if (e.key === "ArrowRight")
              activateSection(Math.min(navItems.length - 1, currentIndex + 1));
          }
        });

        // window resize -> re-position indicator accurately
        window.addEventListener("resize", () => {
          const activeIndex = navItems.findIndex((item) =>
            item.classList.contains("active")
          );
          updateIndicator(activeIndex === -1 ? 0 : activeIndex);
        });
      });