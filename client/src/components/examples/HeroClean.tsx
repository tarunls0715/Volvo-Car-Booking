import HeroClean from "../HeroClean";
import xc90Hero from "@assets/generated_images/volvo_xc90_hero_shot.png";

export default function HeroCleanExample() {
  return (
    <HeroClean
      modelTag="XC90."
      modelDescription="Our iconic large SUV"
      title="Made even better"
      carImage={xc90Hero}
    />
  );
}
