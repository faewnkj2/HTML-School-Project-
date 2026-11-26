
const booksByGenre = {
    "Philosophy": [
        {
            title: "Meditations",
            author: "Marcus Aurelius",
            description: "Personal writings by the Roman Emperor from 161–180 AD. They record his private notes to himself and his thoughts on Stoic philosophy.",
            image: "images/book-meditations.jpg"
        },
        {
            title: "The Daily Stoic",
            author: "Ryan Holiday and Stephen Hanselman",
            description: "A daily book of Stoic philosophy. It has 366 short readings, one for each day of the year.",
            image: "images/book-daily-stoic.jpg"
        },
        {
            title: "The Obstacle Is the Way",
            author: "Ryan Holiday",
            description: "A book about how to turn problems into chances to grow, with ideas from Stoic thinkers.",
            image: "images/book-obstacle-is-the-way.jpg"
        }
    ],
    "Self-improvement": [
        {
            title: "Atomic Habits",
            author: "James Clear",
            description: "A practical guide to building good habits and breaking bad ones with small daily changes.",
            image: "images/book-atomic-habits.jpg"
        },
        {
            title: "Tools of Titans",
            author: "Tim Ferriss",
            description: "Tips and routines from top performers, collected from interviews.",
            image: "images/book-tools-of-titans.jpg"
        },
        {
            title: "Never Split the Difference",
            author: "Chris Voss",
            description: "A former FBI negotiator explains how to talk and negotiate better in daily life.",
            image: "images/book-never-split-the-difference.jpg"
        }
    ],
    "Human Psychology": [
        {
            title: "The 48 Laws of Power",
            author: "Robert Greene",
            description: "A book of rules about power, with stories from history to show each rule.",
            image: "images/book-48-laws-of-power.jpg"
        },
        {
            title: "The Art of Seduction",
            author: "Robert Greene",
            description: "A study of how people influence and attract others, with examples from history and literature.",
            image: "images/book-art-of-seduction.jpg"
        }
    ]
};

const select = document.getElementById("options");
const bookList = document.getElementById("book-list");

function showBooks() {
    const books = booksByGenre[select.value];

    
    if (!books) {
        bookList.innerHTML = '<p class="hint">Choose a category to see books.</p>';
        return;
    }

    
    const cards = books.map(book => `
        <article class="book">
            <img src="${book.image}" alt="Cover of ${book.title}" onerror="this.remove()">
            <div class="book-text">
                <h3>${book.title}</h3>
                <p class="author">${book.author}</p>
                <p>${book.description}</p>
            </div>
        </article>
    `).join("");

    bookList.innerHTML = `<h2 class="genre-title">${select.value}</h2>${cards}`;
}


select.addEventListener("change", showBooks);


showBooks();

const lenis = new Lenis({
    duration: 1.15,   // How long the glide lasts after a wheel tick (try 0.9 - 1.4)
    smoothWheel: true,
    wheelMultiplier: 1.1 // Adjust slightly (1.0 - 1.5) if you want more distance per tick
});

function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}

requestAnimationFrame(raf);