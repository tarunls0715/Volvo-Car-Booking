import { useState } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ImageGalleryProps {
  images: string[];
  title: string;
}

export default function ImageGallery({ images, title }: ImageGalleryProps) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const nextImage = () => {
    setSelectedImage((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setSelectedImage((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className="space-y-4">
      <div
        className="aspect-video w-full overflow-hidden rounded-lg bg-muted cursor-pointer"
        onClick={() => setLightboxOpen(true)}
        data-testid="image-gallery-main"
      >
        <img
          src={images[selectedImage]}
          alt={`${title} view ${selectedImage + 1}`}
          className="w-full h-full object-cover hover-elevate transition-all"
        />
      </div>

      <div className="grid grid-cols-4 gap-3">
        {images.map((image, index) => (
          <button
            key={index}
            onClick={() => setSelectedImage(index)}
            className={`aspect-video overflow-hidden rounded-md bg-muted transition-all hover-elevate active-elevate-2 ${
              selectedImage === index ? "ring-2 ring-primary" : ""
            }`}
            data-testid={`image-thumbnail-${index}`}
          >
            <img src={image} alt={`${title} thumbnail ${index + 1}`} className="w-full h-full object-cover" />
          </button>
        ))}
      </div>

      <Dialog open={lightboxOpen} onOpenChange={setLightboxOpen}>
        <DialogContent className="max-w-5xl p-0 bg-black/95">
          <div className="relative">
            <button
              onClick={() => setLightboxOpen(false)}
              className="absolute top-4 right-4 z-50 p-2 rounded-full bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 transition-colors"
              data-testid="button-close-lightbox"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="relative flex items-center justify-center min-h-[60vh]">
              <img
                src={images[selectedImage]}
                alt={`${title} fullsize ${selectedImage + 1}`}
                className="max-w-full max-h-[80vh] object-contain"
              />

              <Button
                variant="ghost"
                size="icon"
                onClick={prevImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/10 backdrop-blur-sm text-white hover:bg-white/20"
                data-testid="button-prev-image"
              >
                <ChevronLeft className="w-6 h-6" />
              </Button>

              <Button
                variant="ghost"
                size="icon"
                onClick={nextImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/10 backdrop-blur-sm text-white hover:bg-white/20"
                data-testid="button-next-image"
              >
                <ChevronRight className="w-6 h-6" />
              </Button>
            </div>

            <div className="flex justify-center gap-2 p-4">
              {images.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    selectedImage === index ? "bg-white w-8" : "bg-white/40"
                  }`}
                  data-testid={`lightbox-indicator-${index}`}
                />
              ))}
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
