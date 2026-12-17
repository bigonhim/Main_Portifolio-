// Everything the site says. Edit the words here; the components only lay them out.
import type { PlotName } from "@/lib/plotter/plotter";

export const person = {
  name: "Achim Biegon",
  intro:
    "It all started with a semicolon. Now I build web apps, give them a home on AWS, and teach AI agents to do the chores. Built in Kenya, for anywhere with an internet connection.",
  facts: [["Now", "Software and cloud engineer, Colkitt Capital"]],
  email: "achimbiegon4@gmail.com",
  links: [
    { label: "GitHub", href: "https://github.com/bigonhim" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/achimbiegon" },
  ],
};

export const sheets = [
  { id: "cover", title: "Cover" },
  { id: "about", title: "About" },
  { id: "skills", title: "Skills" },
  { id: "projects", title: "Projects" },
  { id: "shelf", title: "Shelf" },
  { id: "contact", title: "Contact" },
];

interface Project {
  title: string;
  line: string;
  plot: PlotName;
  /** Describes the drawing for people who cannot see it. */
  alt: string;
  details: string[][];
  link?: { label: string; href: string };
}

export const projects: Project[] = [
  {
    title: "Cadence, a speaking coach",
    line: "Practise a speech alone, and still find out how it sounded.",
    plot: "voice",
    alt: "A voice recording with a pause marked, the four parts of its score, and seven levels to climb",
    details: [
      [
        "What it does",
        "You talk about a surprise topic. It writes down what you said, then scores your pace, your pauses, your filler words and how well you stayed on topic.",
      ],
      ["My part", "All of it, as my final-year project"],
      [
        "Result",
        "Every point is explained on screen, every recording stays on your own computer, and 125 automated tests keep the scoring honest.",
      ],
      ["Built with", "Django, React, TypeScript, Whisper speech recognition"],
    ],
    link: { label: "Read the code", href: "https://github.com/bigonhim/Public-Speaking-Coaching-System" },
  },
  {
    title: "A full stack on AWS",
    line: "One application, three layers, all in the cloud.",
    plot: "cloud",
    alt: "Three layers of an application, frontend, backend and database, stacked and joined on AWS",
    details: [
      [
        "My part",
        "I deployed the whole application myself: the frontend people see, the backend behind it and the database underneath.",
      ],
      ["Since then", "It is now my day job. I maintain backend systems and the pipelines that release them on AWS."],
      ["Built with", "AWS"],
    ],
  },
  {
    title: "The email agent",
    line: "An inbox that answers itself.",
    plot: "mail",
    alt: "An email read by an agent, sorted into one of four trays, and answered",
    details: [
      ["Problem", "Sorting every incoming email by hand, every day."],
      [
        "My part",
        "I built an AI agent that reads each email and decides what kind it is, then wrote the reply rules for every kind.",
      ],
      ["Result", "The right answer is written and sent without anyone sorting the inbox."],
      ["Built with", "OpenClaw"],
    ],
  },
  {
    title: "Quant platform",
    line: "Tests a trading idea against history before it meets real money.",
    plot: "quant",
    alt: "Market prices as candles, with one strategy's line drawn over them",
    details: [
      [
        "What it does",
        "It collects market prices, runs a strategy over the past and tracks the portfolio: positions, profit and loss, and performance.",
      ],
      ["Built with", "Django"],
    ],
  },
  {
    title: "WhatsApp assistant",
    line: "Answers customers the moment they write.",
    plot: "chat",
    alt: "A chat where every question gets an answer",
    details: [
      [
        "What it does",
        "It replies to customers, sends reminders and status updates, and records every new lead so nobody is forgotten.",
      ],
      ["Built with", "n8n"],
    ],
  },
];

export const story = {
  title: "Starstruck by a semicolon",
  paragraphs: [
    "Some people get starstruck by footballers. For me it was a few lines of C.",
    "I had just finished high school when I opened CS50, Harvard's introduction to computer science. I typed some strange symbols, the machine did exactly what I asked, and I have not recovered since.",
    "I followed that feeling into freelance work, and then into the engine room of a real company, where my job is to make sure nothing stops.",
  ],
};

export const studying = [
  ["Studying", "B.Sc. Computer Science, Dedan Kimathi University of Technology"],
  ["Focus", "Software engineering and artificial intelligence"],
];

interface SkillGroup {
  title: string;
  plot: PlotName;
  /** Each skill, and where it has earned its place. */
  skills: [name: string, use: string][];
}

export const skills: SkillGroup[] = [
  {
    title: "Languages",
    plot: "languages",
    skills: [
      ["Python", "Django apps, Telegram bots and the engine inside Cadence"],
      ["JavaScript", "Whatever moves, opens or answers in the browser"],
      ["TypeScript", "The same with fewer surprises, as in Cadence"],
      ["SQL", "Asking databases the right question"],
      ["PHP", "Web platforms with a MySQL database behind them"],
      ["Java", "Object-oriented programming, by the book"],
      ["C", "The one with the semicolon that started all this"],
      ["HTML and CSS", "The bones of every page, and its good clothes"],
    ],
  },
  {
    title: "Frameworks",
    plot: "frameworks",
    skills: [
      ["Django", "REST APIs, sign-in and the data models underneath"],
      ["React", "Responsive interfaces, built piece by piece"],
    ],
  },
  {
    title: "Cloud and systems",
    plot: "clouds",
    skills: [
      ["AWS", "Full stacks deployed, and the pipelines that release them"],
      ["Linux", "The quiet room where servers live"],
      ["Git", "A memory for every project"],
    ],
  },
  {
    title: "AI and automation",
    plot: "agents",
    skills: [
      ["OpenClaw", "AI agents with a job to do, such as answering email"],
      ["n8n", "Workflows that carry work from one tool to the next"],
      ["Telegram bots", "Assistants that reply in real time"],
      ["Whisper", "Speech turned into text, so Cadence can listen"],
    ],
  },
  {
    title: "Design",
    plot: "design",
    skills: [
      ["Figma", "Wireframes, and prototypes you can click through"],
      ["Photoshop", "Branding and graphics for marketing"],
    ],
  },
];

export const alsoKnown = [
  ["Also on the desk", "VS Code, Visual Studio, Jupyter Notebook, and an Agile way of working"],
  [
    "Underneath it all",
    "Data structures and algorithms, algorithm design, object-oriented programming, software engineering, artificial intelligence, computer organization",
  ],
];

export interface Music {
  name: string;
  /** Apple's 30-second preview: "previewUrl" from itunes.apple.com/search?entity=song&term=… */
  preview: string;
  /** The track on Apple Music. */
  link: string;
}

interface ShelfItem {
  title: string;
  by: string;
  plot: PlotName;
  alt: string;
  /** Adds a play button. */
  music?: Music;
}

export const shelfIntro = "What I read and watch once the laptop is closed.";

export const shelves: { title: string; items: ShelfItem[] }[] = [
  {
    title: "Books",
    items: [
      {
        title: "12 Rules for Life",
        by: "Jordan B. Peterson",
        plot: "rules",
        alt: "A book with the number 12 over twelve ruled lines",
      },
      {
        title: "Man's Search for Meaning",
        by: "Viktor E. Frankl",
        plot: "meaning",
        alt: "A book showing the sun rising behind a barred window",
      },
      { title: "Crime and Punishment", by: "Fyodor Dostoevsky", plot: "crime", alt: "A book showing a pair of tipped scales" },
    ],
  },
  {
    title: "Films",
    items: [
      {
        title: "Interstellar",
        by: "Christopher Nolan, 2014",
        plot: "interstellar",
        alt: "A film frame with a black hole, its bright ring and a small ship",
        music: {
          name: "Cornfield Chase",
          preview:
            "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/3a/ee/23/3aee2300-f6f7-a006-e20f-28092e814cbe/mzaf_1624587954644600228.plus.aac.p.m4a",
          link: "https://music.apple.com/us/album/cornfield-chase/1533983552?i=1533984393",
        },
      },
      {
        title: "Silo",
        by: "The series, by Graham Yost, 2023",
        plot: "silo",
        alt: "A film frame with an underground silo cut open, a staircase winding down through its floors",
      },
      {
        title: "The Social Network",
        by: "David Fincher, 2010",
        plot: "social",
        alt: "A film frame with a network of people, all joined through one",
      },
      {
        title: "Project Hail Mary",
        by: "Phil Lord and Christopher Miller, 2026",
        plot: "hailMary",
        alt: "A film frame with a small spaceship heading for another sun",
      },
    ],
  },
];

export const jobs: { when: string; company: string; role: string; plot: PlotName; text?: string }[] = [
  {
    when: "January 2026 to now",
    company: "Colkitt Capital",
    role: "Software and cloud engineer",
    plot: "colkitt",
    text: "I keep the company's web applications and systems up and running: backends, AWS pipelines, AI agents and n8n workflows.",
  },
  {
    when: "2022 to now",
    company: "Freelance",
    role: "Developer and designer",
    plot: "freelance",
    text: "Telegram bots in Python, Django web apps, React interfaces and Figma prototypes, for clients on Freelancer.com and beyond.",
  },
  { when: "2024 to 2025", company: "Datani Insurance", role: "Designer", plot: "datani" },
];
