import type { Metadata } from "next";
import Image from "next/image";
import { Leaf, Users, Lightbulb, ChefHat } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us — Brew & Co",
  description:
    "Meet Defne and Emre, the founders of Brew & Co in Karaköy, Istanbul.",
};

const ABOUT_HERO =
  "https://images.pexels.com/photos/3184188/pexels-photo-3184188.jpeg?auto=compress&cs=tinysrgb&w=1920&h=800&dpr=1";

const FOUNDERS_PORTRAIT =
  "https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg?auto=compress&cs=tinysrgb&w=800";

const CAFE_ATMOSPHERE =
  "https://images.pexels.com/photos/1307698/pexels-photo-1307698.jpeg?auto=compress&cs=tinysrgb&w=1920&h=600&dpr=1";

const values = [
  {
    icon: Leaf,
    title: "Sourced with Care",
    description:
      "Direct relationships with farmers in Ethiopia, Colombia, and Yemen. We know where every bean comes from — and we pay fairly.",
  },
  {
    icon: Users,
    title: "Community First",
    description:
      "Brew & Co is a gathering place. Our events, our tables, and our time are here for the neighbourhood.",
  },
  {
    icon: Lightbulb,
    title: "Always Curious",
    description:
      "From rotating single-origins to rotating guest speakers, we stay curious. That spirit of inquiry is in every cup.",
  },
  {
    icon: ChefHat,
    title: "Made by Hand",
    description:
      "Every pastry baked from scratch daily. Every coffee pulled with attention. No shortcuts, no compromises.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-latte-200">
      {/* Hero */}
      <section className="relative min-h-[65vh] overflow-hidden">
        <Image
          src={ABOUT_HERO}
          alt="Warm atmosphere inside Brew & Co coffee shop in Karaköy"
          fill
          className="object-cover object-center"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-mocha-950/80 via-mocha-950/35 to-transparent" />
        <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-16 min-h-[65vh] flex items-end pb-16">
          <div className="flex flex-col gap-4 max-w-lg">
            <div className="flex items-center gap-3 text-bronze-300">
              <span className="w-6 h-px bg-bronze-300" />
              <span className="font-sans text-sm font-medium">Our Story</span>
            </div>
            <h1 className="leading-[1.05]">
              <span className="block font-display text-5xl md:text-6xl font-extrabold text-latte-50 leading-tight">
                Two people, one
              </span>
              <span className="block font-display text-5xl md:text-6xl font-bold italic text-bronze-300 leading-tight">
                shared obsession.
              </span>
            </h1>
          </div>
        </div>
      </section>

      {/* Founders Story */}
      <section className="bg-latte-50 py-20 md:py-32">
        <div className="max-w-[1440px] mx-auto px-6 md:px-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-start">
            {/* Portrait */}
            <div className="relative aspect-[3/4] rounded-3xl overflow-hidden">
              <Image
                src={FOUNDERS_PORTRAIT}
                alt="Defne and Emre, founders of Brew & Co"
                fill
                className="object-cover object-center"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>

            {/* Story text */}
            <div className="flex flex-col gap-6 md:pt-4">
              <div className="flex items-center gap-2 text-bronze-500">
                <span className="w-6 h-px bg-bronze-500" />
                <span className="font-sans text-sm font-medium">Defne Kaya &amp; Emre Şahin</span>
              </div>

              <div className="flex flex-col gap-5 font-sans text-base text-mocha-700 leading-[1.8]">
                <p>
                  We started Brew &amp; Co because we believed Istanbul deserved a coffee
                  shop that felt like home — not a corporate chain, not a trendy pop-up,
                  but a place where the coffee was honest, the pastries were baked fresh
                  each morning, and everyone who walked through the door felt seen.
                </p>
                <p>
                  Defne was born in İzmir, where she trained as an architect. She spent
                  years drawing spaces meant to hold people — schools, community centres,
                  family homes. It was during a semester abroad in Melbourne that something
                  shifted. She walked into a tiny specialty café in Fitzroy, ordered a flat
                  white on a whim, and spent the next two hours in conversation about
                  single-origin processing methods. She came home with notebooks full of
                  café sketches and a question she couldn&apos;t shake: why didn&apos;t Istanbul
                  have more places like that?
                </p>
                <p>
                  Emre grew up in Beyoğlu, the son of a spice merchant who taught him that
                  the best ingredients always tell a story. After studying food science, he
                  spent seven years as a green coffee buyer, travelling between the
                  highlands of Yirgacheffe, the farms of Huila, and the ancient terraced
                  fields of Yemen. He cupped thousands of lots, built friendships with
                  dozens of farmers, and learned that great coffee is always the result of
                  someone&apos;s patience, care, and willingness to do things the hard way.
                </p>
                <p>
                  We met at a coffee symposium in Porto in 2019, introduced by a mutual
                  friend over a memorable natural-processed Ethiopian. We spent two days
                  arguing warmly about everything from roast profiles to the social
                  responsibility of specialty coffee. By the end of the weekend, we had
                  swapped numbers and begun drafting what would eventually become Brew &amp; Co
                  on a paper napkin in the airport.
                </p>
                <p>
                  We married in 2021, and opened the doors to Brew &amp; Co in Karaköy,
                  Istanbul, in the spring of 2023. We chose Karaköy because we love its
                  contradictions — the old fishermen&apos;s warehouses turned gallery spaces, the
                  narrow streets full of locals and travellers, the way the Bosphorus light
                  hits the cobblestones at golden hour.
                </p>
                <p>
                  Community is the word we come back to most. Open Talk Sundays started
                  because Defne missed the late-night conversations from architecture
                  school — the kind where someone challenges your assumptions and you leave
                  thinking differently. Coffee Tasting Saturdays began because Emre wanted
                  to share the knowledge gathered across years and continents, without the
                  intimidating formality of a wine tasting. Both events are free. Both are
                  open to everyone.
                </p>
                <p className="font-medium text-mocha-900">
                  We are glad you are here.
                </p>
                <p className="font-display text-lg italic text-bronze-500">
                  — Defne &amp; Emre
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-latte-200 py-20 md:py-32">
        <div className="max-w-[1440px] mx-auto px-6 md:px-16">
          <div className="flex flex-col gap-3 max-w-lg mb-12">
            <div className="flex items-center gap-2 text-bronze-500">
              <span className="w-6 h-px bg-bronze-500" />
              <span className="font-sans text-sm font-medium">What We Stand For</span>
            </div>
            <h2 className="leading-tight">
              <span className="block font-display text-4xl md:text-5xl font-extrabold text-mocha-900">
                Our
              </span>
              <span className="block font-display text-4xl md:text-5xl font-bold italic text-bronze-500">
                Values
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {values.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="flex items-start gap-5 bg-latte-50 rounded-2xl border border-latte-400 p-7"
              >
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-latte-icon flex items-center justify-center">
                  <Icon size={22} className="text-mocha-800" strokeWidth={1.5} />
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="font-display text-xl font-semibold text-mocha-900">
                    {title}
                  </h3>
                  <p className="font-sans text-sm text-mocha-700 leading-relaxed">
                    {description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Atmosphere strip */}
      <section className="relative h-72 md:h-[460px] overflow-hidden">
        <Image
          src={CAFE_ATMOSPHERE}
          alt="The warm, welcoming atmosphere of Brew & Co in Karaköy"
          fill
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-mocha-950/20" />
      </section>
    </div>
  );
}
