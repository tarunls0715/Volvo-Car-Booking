import { Button } from "@/components/ui/button";
import { Link } from "wouter";

interface HeroCleanProps {
  modelTag: string;
  modelDescription: string;
  title: string;
  carImage: string;
  configureLink?: string;
}

export default function HeroClean({ modelTag, modelDescription, title, carImage, configureLink = "/book" }: HeroCleanProps) {
  return (
    <section className="relative min-h-screen bg-background flex flex-col pt-16 md:pt-20">
      <div className="flex-1 flex flex-col items-center justify-center py-12 md:py-20 px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <p className="text-sm font-medium">
            <span className="font-semibold">{modelTag}</span> {modelDescription}
          </p>
        </div>
        <div className="max-w-7xl w-full text-center mb-8">
          <h1 className="font-heading font-bold text-5xl sm:text-6xl md:text-7xl lg:text-8xl mb-8 leading-tight">
            {title}
          </h1>
        </div>

        <div className="w-full max-w-6xl">
          <div className="relative">
            <img
              src={carImage}
              alt={`${modelTag} - ${title}`}
              className="w-full h-auto object-contain"
              data-testid="image-hero-car"
            />
          </div>
        </div>
      </div>

      <div className="flex justify-center gap-2 pb-8">
        <button className="w-2 h-2 rounded-full bg-foreground" />
        <button className="w-2 h-2 rounded-full bg-muted-foreground/30" />
        <button className="w-2 h-2 rounded-full bg-muted-foreground/30" />
      </div>
    </section>
  );
}
