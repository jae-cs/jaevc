const quotes = [
  {
    quote: "The future depends on what you do today.",
    person: "Mahatma Gandhi",
    detail: "Indian lawyer and anti-colonial leader",
    tag: "Leadership • India • 20th century",
    image: {
      src: "https://images.unsplash.com/photo-1516302752625-fcc3c50ae61f?auto=format&fit=crop&w=1200&q=80",
      alt: "Warm sunrise over a quiet landscape symbolizing reflection and resolve.",
      title: "A quiet beginning",
      caption: "Used as a thematic image for Gandhi's emphasis on action, discipline, and moral clarity."
    }
  },
  {
    quote: "I have no special talent. I am only passionately curious.",
    person: "Albert Einstein",
    detail: "German-born theoretical physicist",
    tag: "Science • Europe • 20th century",
    image: {
      src: "https://images.unsplash.com/photo-1502134249126-9f3755a50d78?auto=format&fit=crop&w=1200&q=80",
      alt: "A night sky filled with stars and a visible band of the Milky Way.",
      title: "Curiosity and scale",
      caption: "A cosmic image reinforces Einstein's lifelong fascination with the structure of the universe."
    }
  },
  {
    quote: "Knowledge is like a garden: if it is not cultivated, it cannot be harvested.",
    person: "African Proverb",
    detail: "Traditional wisdom from the African continent",
    tag: "Wisdom • Africa • Oral tradition",
    image: {
      src: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=1200&q=80",
      alt: "Close-up view of a cultivated garden with rows of plants in sunlight.",
      title: "Growth requires care",
      caption: "The garden image directly reflects the proverb's metaphor of learning through steady cultivation."
    }
  },
  {
    quote: "The journey of a thousand miles begins with one step.",
    person: "Lao Tzu",
    detail: "Ancient Chinese philosopher associated with Taoism",
    tag: "Philosophy • China • Antiquity",
    image: {
      src: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80",
      alt: "A long path winding through distant mountains.",
      title: "The first step",
      caption: "A path into the mountains echoes the idea that long undertakings start with a single decision."
    }
  },
  {
    quote: "No one is born hating another person because of the color of his skin, or his background, or his religion.",
    person: "Nelson Mandela",
    detail: "South African anti-apartheid leader and president",
    tag: "Justice • South Africa • 20th century",
    image: {
      src: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=80",
      alt: "A group of people standing closely together with raised hands.",
      title: "Shared humanity",
      caption: "A people-centered image supports Mandela's message about dignity, learning, and solidarity."
    }
  },
  {
    quote: "The most difficult thing is the decision to act, the rest is merely tenacity.",
    person: "Amelia Earhart",
    detail: "American aviation pioneer",
    tag: "Courage • United States • 20th century",
    image: {
      src: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1200&q=80",
      alt: "View from an airplane wing above clouds during sunset.",
      title: "Motion and resolve",
      caption: "Aviation imagery suits Earhart's life and her idea that bold action must be followed by persistence."
    }
  },
  {
    quote: "If you want to lift yourself up, lift up someone else.",
    person: "Booker T. Washington",
    detail: "American educator and author",
    tag: "Service • United States • 19th century",
    image: {
      src: "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=1200&q=80",
      alt: "Two people helping each other climb over a rocky ledge.",
      title: "Rising together",
      caption: "The image translates Washington's message into a simple visual of mutual support."
    }
  },
  {
    quote: "In the middle of difficulty lies opportunity.",
    person: "Albert Einstein",
    detail: "German-born theoretical physicist",
    tag: "Resilience • Europe • 20th century",
    image: {
      src: "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1200&q=80",
      alt: "Sunlight breaking through dark clouds over a mountain range.",
      title: "Opportunity in contrast",
      caption: "Light cutting through storm clouds makes the quote's contrast visible without illustration-heavy design."
    }
  },
  {
    quote: "It is never too late to be what you might have been.",
    person: "George Eliot",
    detail: "English novelist Mary Ann Evans",
    tag: "Growth • England • 19th century",
    image: {
      src: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=1200&q=80",
      alt: "A lone tree standing in soft evening light over open fields.",
      title: "Renewal remains possible",
      caption: "The image leans into reinvention and late-blooming possibility, matching the quote's tone."
    }
  },
  {
    quote: "Our ability to reach unity in diversity will be the beauty and the test of our civilization.",
    person: "Mahatma Gandhi",
    detail: "Indian lawyer and anti-colonial leader",
    tag: "Change • India • 20th century",
    image: {
      src: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
      alt: "A reflective lake with mountains and a calm sky at dawn.",
      title: "Inner change, outer world",
      caption: "The stillness of the scene complements Gandhi's focus on shared humanity, balance, and civic responsibility."
    }
  },
  {
    quote: "Do not wait for leaders; do it alone, person to person.",
    person: "Mother Teresa",
    detail: "Catholic nun and humanitarian born in Skopje",
    tag: "Service • Global • 20th century",
    image: {
      src: "https://images.unsplash.com/photo-1502920917128-1aa500764b6d?auto=format&fit=crop&w=1200&q=80",
      alt: "A rugged hiking trail leading upward across a steep ridge.",
      title: "Action at the human scale",
      caption: "The climbing path fits the idea of responsibility taken step by step, without waiting for permission or status."
    }
  },
  {
    quote: "The way to get started is to quit talking and begin doing.",
    person: "Walt Disney",
    detail: "American animator and producer",
    tag: "Action • United States • 20th century"
  }
];

const dateLabel = document.getElementById("dateLabel");
const quoteTag = document.getElementById("quoteTag");
const quoteText = document.getElementById("quoteText");
const speakerName = document.getElementById("speakerName");
const speakerDetail = document.getElementById("speakerDetail");
const quoteImage = document.getElementById("quoteImage");
const visualCard = document.getElementById("visualCard");
const visualTitle = document.getElementById("visualTitle");
const visualCaption = document.getElementById("visualCaption");
const refreshButton = document.getElementById("refreshQuote");
const themeToggle = document.getElementById("themeToggle");
const themeToggleLabel = themeToggle.querySelector(".theme-toggle__label");
const storageKey = "daily-world-quotes-theme";

function getPreferredTheme() {
  const savedTheme = window.localStorage.getItem(storageKey);
  if (savedTheme === "light" || savedTheme === "dark") {
    return savedTheme;
  }

  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function applyTheme(theme) {
  document.body.dataset.theme = theme;
  themeToggle.setAttribute("aria-pressed", String(theme === "dark"));
  themeToggleLabel.textContent = theme === "dark" ? "Light mode" : "Dark mode";
}

function getDayIndex(date = new Date()) {
  const utcDay = Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000);
  return utcDay % quotes.length;
}

function renderQuote(index) {
  const entry = quotes[index];

  dateLabel.textContent = new Intl.DateTimeFormat("en", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric"
  }).format(new Date());

  quoteTag.textContent = entry.tag;
  quoteText.textContent = `"${entry.quote}"`;
  speakerName.textContent = entry.person;
  speakerDetail.textContent = entry.detail;

  if (entry.image) {
    visualCard.classList.remove("is-hidden");
    quoteImage.src = entry.image.src;
    quoteImage.alt = entry.image.alt;
    visualTitle.textContent = entry.image.title;
    visualCaption.textContent = entry.image.caption;
  } else {
    visualCard.classList.add("is-hidden");
    quoteImage.removeAttribute("src");
    quoteImage.alt = "";
    visualTitle.textContent = "";
    visualCaption.textContent = "";
  }
}

applyTheme(getPreferredTheme());

const dailyIndex = getDayIndex();
renderQuote(dailyIndex);

refreshButton.addEventListener("click", () => {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  renderQuote(randomIndex);
});

themeToggle.addEventListener("click", () => {
  const nextTheme = document.body.dataset.theme === "dark" ? "light" : "dark";
  window.localStorage.setItem(storageKey, nextTheme);
  applyTheme(nextTheme);
});
