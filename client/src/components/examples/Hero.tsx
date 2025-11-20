import Hero from "../Hero";

export default function HeroExample() {
  return (
    <Hero
      title="Scandinavian Luxury Redefined"
      subtitle="Experience the perfect harmony of safety, sustainability and Scandinavian design"
      primaryCta={{ text: "Explore Models", href: "/models" }}
      secondaryCta={{ text: "Book Test Drive", href: "/book" }}
    />
  );
}
