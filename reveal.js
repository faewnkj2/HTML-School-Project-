
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target); 
        }
    });
}, { threshold: 0.2 }); 

const list = document.getElementById("book-list");

function watchCards() {
    list.querySelectorAll(".book").forEach((card) => revealObserver.observe(card));
}

new MutationObserver(watchCards).observe(list, { childList: true });
watchCards();