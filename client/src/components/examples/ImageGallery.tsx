import ImageGallery from "../ImageGallery";
import xc90Hero from "@assets/generated_images/volvo_xc90_hero_shot.png";
import xc60Catalog from "@assets/generated_images/volvo_xc60_catalog_view.png";
import s90Side from "@assets/generated_images/volvo_s90_side_view.png";
import wheelDetail from "@assets/generated_images/volvo_wheel_detail_shot.png";

export default function ImageGalleryExample() {
  const mockImages = [xc90Hero, xc60Catalog, s90Side, wheelDetail];

  return (
    <div className="p-8">
      <ImageGallery images={mockImages} title="Volvo XC90" />
    </div>
  );
}
