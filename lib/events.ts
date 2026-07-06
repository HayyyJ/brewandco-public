export interface BrewEvent {
  id: string;
  type: "open-talk" | "coffee-tasting";
  title: string;
  date: string;
  displayDate: string;
  time: string;
  displayTime: string;
  description: string;
  speaker: string;
  imageUrl: string;
  imageAlt: string;
  ctaLabel: string;
}

export const upcomingEvents: BrewEvent[] = [
  // Open Talk Sundays
  {
    id: "open-talk-2026-07-05",
    type: "open-talk",
    title: "The Psychology of Habit",
    date: "2026-07-05",
    displayDate: "Sunday, 5 July 2026",
    time: "18:00",
    displayTime: "6:00 PM",
    description:
      "Dr. Ayşe Yılmaz, behavioral psychologist, on how small daily rituals quietly shape who we become — and how to design better ones.",
    speaker: "Dr. Ayşe Yılmaz",
    imageUrl:
      "https://images.pexels.com/photos/2173508/pexels-photo-2173508.jpeg?auto=compress&cs=tinysrgb&w=800",
    imageAlt: "People gathered at a community talk",
    ctaLabel: "Add to Calendar",
  },
  {
    id: "open-talk-2026-07-12",
    type: "open-talk",
    title: "Design as Empathy",
    date: "2026-07-12",
    displayDate: "Sunday, 12 July 2026",
    time: "18:00",
    displayTime: "6:00 PM",
    description:
      "Mert Bostancı, industrial designer, on what it means to design for people who don't look like you — and why most design still fails at this.",
    speaker: "Mert Bostancı",
    imageUrl:
      "https://images.pexels.com/photos/2173508/pexels-photo-2173508.jpeg?auto=compress&cs=tinysrgb&w=800",
    imageAlt: "Audience listening at a community talk",
    ctaLabel: "Add to Calendar",
  },
  {
    id: "open-talk-2026-07-19",
    type: "open-talk",
    title: "What Science Says About Connection",
    date: "2026-07-19",
    displayDate: "Sunday, 19 July 2026",
    time: "18:00",
    displayTime: "6:00 PM",
    description:
      "Nilüfer Çelik, neuroscientist, on loneliness, belonging, and what the social brain actually needs — and is rarely given.",
    speaker: "Nilüfer Çelik",
    imageUrl:
      "https://images.pexels.com/photos/2173508/pexels-photo-2173508.jpeg?auto=compress&cs=tinysrgb&w=800",
    imageAlt: "Community gathering at Brew & Co",
    ctaLabel: "Add to Calendar",
  },
  {
    id: "open-talk-2026-07-26",
    type: "open-talk",
    title: "Starting Small: The Micro-Business",
    date: "2026-07-26",
    displayDate: "Sunday, 26 July 2026",
    time: "18:00",
    displayTime: "6:00 PM",
    description:
      "Selin Akça, entrepreneur and business journalist, on building something real without the startup circus — patience, craft, and small bets.",
    speaker: "Selin Akça",
    imageUrl:
      "https://images.pexels.com/photos/2173508/pexels-photo-2173508.jpeg?auto=compress&cs=tinysrgb&w=800",
    imageAlt: "Speaker at Brew & Co Open Talk",
    ctaLabel: "Add to Calendar",
  },
  // Coffee Tasting Saturdays
  {
    id: "tasting-2026-07-11",
    type: "coffee-tasting",
    title: "Ethiopia Natural — Yirgacheffe",
    date: "2026-07-11",
    displayDate: "Saturday, 11 July 2026",
    time: "10:00",
    displayTime: "10:00 AM",
    description:
      "Honey-process natural from Yirgacheffe. Expect blueberry, jasmine, and a wine-like body. Guided by Emre Şahin, Brew & Co co-founder.",
    speaker: "Emre Şahin",
    imageUrl:
      "https://images.pexels.com/photos/894695/pexels-photo-894695.jpeg?auto=compress&cs=tinysrgb&w=800",
    imageAlt: "Coffee cupping session with multiple cups",
    ctaLabel: "Reserve a Seat",
  },
  {
    id: "tasting-2026-07-18",
    type: "coffee-tasting",
    title: "Colombia Washed — Huila",
    date: "2026-07-18",
    displayDate: "Saturday, 18 July 2026",
    time: "10:00",
    displayTime: "10:00 AM",
    description:
      "A fully washed lot from Huila's high-altitude farms. Red apple, brown sugar, and a clean, lingering finish. Guided by Emre Şahin.",
    speaker: "Emre Şahin",
    imageUrl:
      "https://images.pexels.com/photos/894695/pexels-photo-894695.jpeg?auto=compress&cs=tinysrgb&w=800",
    imageAlt: "Specialty coffee tasting at Brew & Co",
    ctaLabel: "Reserve a Seat",
  },
  {
    id: "tasting-2026-07-25",
    type: "coffee-tasting",
    title: "Yemen Mokhtar — Ancient Varietals",
    date: "2026-07-25",
    displayDate: "Saturday, 25 July 2026",
    time: "10:00",
    displayTime: "10:00 AM",
    description:
      "Ancient Yemeni Mokhtar varietals — raisin, dark chocolate, and a complexity unlike anything else in specialty coffee. Guided by Emre Şahin.",
    speaker: "Emre Şahin",
    imageUrl:
      "https://images.pexels.com/photos/894695/pexels-photo-894695.jpeg?auto=compress&cs=tinysrgb&w=800",
    imageAlt: "Coffee cupping with Yemeni beans",
    ctaLabel: "Reserve a Seat",
  },
  {
    id: "tasting-2026-08-01",
    type: "coffee-tasting",
    title: "Costa Rica Anaerobic — Tropical Ferment",
    date: "2026-08-01",
    displayDate: "Saturday, 1 August 2026",
    time: "10:00",
    displayTime: "10:00 AM",
    description:
      "Anaerobically fermented Costa Rican coffee — pineapple, tropical fruit, and extraordinary complexity. Guided by Emre Şahin.",
    speaker: "Emre Şahin",
    imageUrl:
      "https://images.pexels.com/photos/894695/pexels-photo-894695.jpeg?auto=compress&cs=tinysrgb&w=800",
    imageAlt: "Coffee cupping session at Brew & Co",
    ctaLabel: "Reserve a Seat",
  },
];

export function getEventsByType(type: BrewEvent["type"]): BrewEvent[] {
  return upcomingEvents.filter((e) => e.type === type);
}

export function getHomeEvents(): BrewEvent[] {
  const talks = getEventsByType("open-talk").slice(0, 2);
  const tastings = getEventsByType("coffee-tasting").slice(0, 2);
  return [...talks, ...tastings];
}
