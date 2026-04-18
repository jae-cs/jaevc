const quotes = [
  {
    quote: "The future depends on what you do today.",
    person: "Mahatma Gandhi",
    detail: "Indian lawyer and anti-colonial leader",
    tag: "Leadership • India • 20th century",
    summary:
      "Gandhi's line stays useful because it shifts attention away from vague ambition and toward daily conduct. It is a disciplined reminder that long-term change is built from repeated short-term choices.",
    image: {
      src: "https://images.unsplash.com/photo-1516302752625-fcc3c50ae61f?auto=format&fit=crop&w=1200&q=80",
      alt: "Warm sunrise over a quiet landscape symbolizing reflection and resolve.",
      title: "A quiet beginning",
      caption: "A thematic image used to reinforce the quote's emphasis on action, discipline, and moral clarity."
    }
  },
  {
    quote: "I have no special talent. I am only passionately curious.",
    person: "Albert Einstein",
    detail: "German-born theoretical physicist",
    tag: "Science • Europe • 20th century",
    summary:
      "This quote is often remembered because it lowers the mystique around genius. Curiosity is presented not as a decorative trait, but as a working method that can be practiced and repeated.",
    image: {
      src: "https://images.unsplash.com/photo-1502134249126-9f3755a50d78?auto=format&fit=crop&w=1200&q=80",
      alt: "A night sky filled with stars and a visible band of the Milky Way.",
      title: "Curiosity and scale",
      caption: "The image supports the sense of wonder associated with scientific inquiry and Einstein's public legacy."
    }
  },
  {
    quote: "Knowledge is like a garden: if it is not cultivated, it cannot be harvested.",
    person: "African Proverb",
    detail: "Traditional wisdom from the African continent",
    tag: "Wisdom • Africa • Oral tradition",
    summary:
      "The strength of this proverb is its practical metaphor. Learning is not framed as a possession but as a living process that demands patience, maintenance, and repeated effort.",
    image: {
      src: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=1200&q=80",
      alt: "Close-up view of a cultivated garden with rows of plants in sunlight.",
      title: "Growth requires care",
      caption: "The garden image mirrors the proverb's core metaphor without overstating or literalizing the message."
    }
  },
  {
    quote: "The journey of a thousand miles begins with one step.",
    person: "Lao Tzu",
    detail: "Ancient Chinese philosopher associated with Taoism",
    tag: "Philosophy • China • Antiquity",
    summary:
      "People return to this line because it solves a familiar problem: scale. It reduces intimidating goals to a first movement and makes progress thinkable again.",
    image: {
      src: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80",
      alt: "A long path winding through distant mountains.",
      title: "The first step",
      caption: "A mountain path visually supports the quote's idea that even large undertakings start with a single action."
    }
  },
  {
    quote: "No one is born hating another person because of the color of his skin, or his background, or his religion.",
    person: "Nelson Mandela",
    detail: "South African anti-apartheid leader and president",
    tag: "Justice • South Africa • 20th century",
    summary:
      "Mandela's statement remains important because it treats prejudice as learned behavior rather than destiny. That framing leaves open the equally important possibility that people can be taught something better.",
    image: {
      src: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=80",
      alt: "A group of people standing closely together with raised hands.",
      title: "Shared humanity",
      caption: "A people-centered image supports the quote's central message about dignity, education, and solidarity."
    }
  },
  {
    quote: "The most difficult thing is the decision to act, the rest is merely tenacity.",
    person: "Amelia Earhart",
    detail: "American aviation pioneer",
    tag: "Courage • United States • 20th century",
    summary:
      "Earhart's quote stands out because it separates two kinds of difficulty. Beginning requires a leap; continuing requires endurance. Readers tend to recognize both stages immediately.",
    image: {
      src: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1200&q=80",
      alt: "View from an airplane wing above clouds during sunset.",
      title: "Motion and resolve",
      caption: "Aviation imagery connects the quote to Earhart's life while emphasizing momentum after commitment."
    }
  },
  {
    quote: "If you want to lift yourself up, lift up someone else.",
    person: "Booker T. Washington",
    detail: "American educator and author",
    tag: "Service • United States • 19th century",
    summary:
      "This line remains durable because it rejects the idea that progress is purely individual. It treats service as a practical route to personal growth rather than a separate moral category.",
    image: {
      src: "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=1200&q=80",
      alt: "Two people helping each other climb over a rocky ledge.",
      title: "Rising together",
      caption: "The image reinforces the quote's direct connection between mutual help and shared advancement."
    }
  },
  {
    quote: "In the middle of difficulty lies opportunity.",
    person: "Albert Einstein",
    detail: "German-born theoretical physicist",
    tag: "Resilience • Europe • 20th century",
    summary:
      "The appeal of this quote is its refusal to romanticize hardship while still insisting that hardship can reveal openings that comfort never exposes.",
    image: {
      src: "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1200&q=80",
      alt: "Sunlight breaking through dark clouds over a mountain range.",
      title: "Opportunity in contrast",
      caption: "Light breaking through cloud cover creates a simple visual analogy for possibility emerging inside strain."
    }
  },
  {
    quote: "It is never too late to be what you might have been.",
    person: "George Eliot",
    detail: "English novelist Mary Ann Evans",
    tag: "Growth • England • 19th century",
    summary:
      "Readers often return to this quote because it pushes back against the idea that identity hardens permanently with time. It gives change a moral and emotional legitimacy.",
    image: {
      src: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=1200&q=80",
      alt: "A lone tree standing in soft evening light over open fields.",
      title: "Renewal remains possible",
      caption: "The open landscape matches the quote's tone of recovery, possibility, and unfinished life."
    }
  },
  {
    quote: "Our ability to reach unity in diversity will be the beauty and the test of our civilization.",
    person: "Mahatma Gandhi",
    detail: "Indian lawyer and anti-colonial leader",
    tag: "Change • India • 20th century",
    summary:
      "This line is useful because it treats diversity as a civic challenge rather than a slogan. Unity here is not sameness. It is a test of whether a society can hold differences without collapsing into hostility.",
    image: {
      src: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
      alt: "A reflective lake with mountains and a calm sky at dawn.",
      title: "Inner change, outer world",
      caption: "The stillness of the scene complements the quote's argument for balance, restraint, and civic maturity."
    }
  },
  {
    quote: "Do not wait for leaders; do it alone, person to person.",
    person: "Mother Teresa",
    detail: "Catholic nun and humanitarian born in Skopje",
    tag: "Service • Global • 20th century",
    summary:
      "The quote remains compelling because it narrows moral responsibility to the scale of the next human interaction. It asks less about systems first and more about immediate conduct.",
    image: {
      src: "https://images.unsplash.com/photo-1502920917128-1aa500764b6d?auto=format&fit=crop&w=1200&q=80",
      alt: "A rugged hiking trail leading upward across a steep ridge.",
      title: "Action at the human scale",
      caption: "A steady upward path reflects the quote's emphasis on personal responsibility taken one encounter at a time."
    }
  },
  {
    quote: "The way to get started is to quit talking and begin doing.",
    person: "Walt Disney",
    detail: "American animator and producer",
    tag: "Action • United States • 20th century",
    summary:
      "This is a plainspoken productivity quote with lasting reach because it identifies a common trap: mistaking discussion, planning, or aspiration for real forward motion."
  }
];

const storageKey = "daily-world-quotes-theme";
const themeToggle = document.getElementById("themeToggle");
const themeToggleLabel = themeToggle ? themeToggle.querySelector(".theme-toggle__label") : null;

function getPreferredTheme() {
  const savedTheme = window.localStorage.getItem(storageKey);
  if (savedTheme === "light" || savedTheme === "dark") {
    return savedTheme;
  }

  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function applyTheme(theme) {
  document.body.dataset.theme = theme;

  if (themeToggle && themeToggleLabel) {
    themeToggle.setAttribute("aria-pressed", String(theme === "dark"));
    themeToggleLabel.textContent = theme === "dark" ? "Light mode" : "Dark mode";
  }
}

function getDayIndex(date = new Date()) {
  const utcDay = Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000);
  return utcDay % quotes.length;
}

function renderQuote(index) {
  const dateLabel = document.getElementById("dateLabel");
  const quoteTag = document.getElementById("quoteTag");
  const quoteText = document.getElementById("quoteText");
  const speakerName = document.getElementById("speakerName");
  const speakerDetail = document.getElementById("speakerDetail");
  const quoteInsight = document.getElementById("quoteInsight");
  const quoteImage = document.getElementById("quoteImage");
  const visualCard = document.getElementById("visualCard");
  const visualTitle = document.getElementById("visualTitle");
  const visualCaption = document.getElementById("visualCaption");

  if (!dateLabel || !quoteTag || !quoteText || !speakerName || !speakerDetail || !quoteInsight) {
    return;
  }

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
  quoteInsight.textContent = entry.summary;

  if (entry.image && quoteImage && visualCard && visualTitle && visualCaption) {
    quoteImage.src = entry.image.src;
    quoteImage.alt = entry.image.alt;
    visualTitle.textContent = entry.image.title;
    visualCaption.textContent = entry.image.caption;
    visualCard.hidden = false;
  } else if (visualCard && quoteImage && visualTitle && visualCaption) {
    visualCard.hidden = true;
    quoteImage.removeAttribute("src");
    quoteImage.alt = "";
    visualTitle.textContent = "";
    visualCaption.textContent = "";
  }
}

function renderArchive() {
  const archiveGrid = document.getElementById("archiveGrid");

  if (!archiveGrid) {
    return;
  }

  archiveGrid.innerHTML = "";

  quotes.forEach((entry) => {
    const card = document.createElement("article");
    card.className = "content-card archive-item";

    card.innerHTML = `
      <div class="archive-item__meta">
        <span>${entry.tag}</span>
      </div>
      <blockquote>"${entry.quote}"</blockquote>
      <p class="archive-item__person">${entry.person}</p>
      <p class="archive-item__summary">${entry.summary}</p>
    `;

    archiveGrid.appendChild(card);
  });
}

applyTheme(getPreferredTheme());
renderQuote(getDayIndex());
renderArchive();

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const nextTheme = document.body.dataset.theme === "dark" ? "light" : "dark";
    window.localStorage.setItem(storageKey, nextTheme);
    applyTheme(nextTheme);
  });
}

const refreshButton = document.getElementById("refreshQuote");

if (refreshButton) {
  refreshButton.addEventListener("click", () => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    renderQuote(randomIndex);
  });
}
