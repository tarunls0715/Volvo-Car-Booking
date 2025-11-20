import CarCard from "../CarCard";
import xc90Hero from "@assets/generated_images/volvo_xc90_hero_shot.png";

export default function CarCardExample() {
  const mockCar = {
    id: "xc90-recharge",
    name: "XC90 Recharge",
    tagline: "Our flagship SUV. Electrified.",
    type: "electric" as const,
    price: 89950,
    image: xc90Hero,
    gallery: [],
    interiorImages: [],
    description: "The Volvo XC90 Recharge combines luxury, versatility and electrification in our most awarded SUV.",
    keyFeatures: [],
    specifications: {
      performance: [],
      safety: [],
      technology: [],
      dimensions: []
    }
  };

  return (
    <div className="p-8">
      <CarCard car={mockCar} />
    </div>
  );
}
