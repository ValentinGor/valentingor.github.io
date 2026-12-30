document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute("href"));
        target.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    });
});

const burger = document.querySelector(".burger");
const mmenu = document.querySelector(".mobile-menu");

burger.addEventListener("click", () => {
    burger.classList.toggle("active");
    mmenu.classList.toggle("active");
});

// Badges appear one by one when the block comes into view
const badgesList = document.querySelector(".badges__list");

if (badgesList && "IntersectionObserver" in window) {
    badgesList.querySelectorAll(".badge").forEach((badge, i) => badge.style.setProperty("--i", i));
    badgesList.classList.add("is-ready");

    const badgesObserver = new IntersectionObserver(
        (entries) => {
            if (entries.some((entry) => entry.isIntersecting)) {
                badgesList.classList.add("is-visible");
                badgesObserver.disconnect();
            }
        },
        { threshold: 0.1 }
    );
    badgesObserver.observe(badgesList);
}