/* ============ EDIT THIS PART ============ */
export const BIRTHDAY_CONFIG = {
  friendName: "Noodles manda",
  subtitle: "Happy Birthday",
  teaserLine: "for the close friend who feels like home",
  buttonText: "Open Your Surprise",
  signOff: "— always your bestest friend 🤍",
  finalWish:
    "May this year bring you gentle mornings, loud laughs, and every bit of joy you give to everyone around you.",

  openingLines: [
    "Through every late-night laugh, every quiet storm, and every unplanned adventure…",
    "you didn't just stay in my life — you made it softer and brighter.",
    "Today, the whole world celebrates my favourite close friend.",
  ],

  // Featured video in the "my favourite human" section (placed in public/Noodles.mp4)
  featuredVideo: {
    src: `${import.meta.env.BASE_URL}Noodles.mp4`,
    caption: "my favourite human",
    date: "Always",
    note: "Day one energy",
  },

  // 3D Tarot-style Flip Cards
  closeFriendCards: [
    {
      num: "01",
      title: "Your Laugh",
      emoji: "✨",
      accent: "#f2c66d",
      back: "The kind of laugh that instantly fixes my worst days and turns ordinary silence into my favourite sound.",
    },
    {
      num: "02",
      title: "Odd-Hour Talks",
      emoji: "🌙",
      accent: "#c9a7ff",
      back: "From random 2 AM overthinking to silly inside jokes nobody else gets — you always stay and listen.",
    },
    {
      num: "03",
      title: "How You Show Up",
      emoji: "🤍",
      accent: "#ffd3df",
      back: "No matter how busy or chaotic life gets, you show up with warmth, honesty, and a heart of gold.",
    },
    {
      num: "04",
      title: "Chaos & Comfort",
      emoji: "🥂",
      accent: "#e8869f",
      back: "Somehow you're both my biggest partner in crime and the calmest safe space I've ever known.",
    },
  ],

  // Interactive Friendship Jar Notes
  jarNotes: [
    "No matter where life takes us, I'm always cheering the loudest in your corner.",
    "Thank you for being the person I never have to pretend around.",
    "You make even the smallest, most ordinary days feel like a movie scene.",
    "If I had to pick my closest friend in every lifetime, it would still be you.",
    "Whenever you doubt yourself, remember how deeply you're loved and appreciated.",
    "Here's to a hundred more inside jokes, long talks, and memories we haven't made yet.",
  ],

  letter: `Dear Noodles Manda,

Thank you for being the person I can be completely, unfilteredly myself with.
For the laughs that hurt my cheeks, the silly talks at odd hours, and the quiet way you always understand without me having to explain.

Having a close friend like you isn't just lucky — it's one of the best things that has ever happened to me.
I hope this year gives back every ounce of kindness, warmth, and magic you pour into others.

I'm endlessly grateful for you. Happy Birthday! 🤍`,

  // Background music file placed in public/perfect-instrumental.mp3
  musicSrc: `${import.meta.env.BASE_URL}perfect-instrumental.mp3`,
  musicTitle: "Perfect (Instrumental)",
};
