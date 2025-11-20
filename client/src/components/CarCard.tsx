import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import { Car } from "@shared/schema";
import { Zap, Fuel } from "lucide-react";

interface CarCardProps {
  car: Car;
}

export default function CarCard({ car }: CarCardProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <Card className="overflow-hidden hover-elevate active-elevate-2 transition-all duration-300 group" data-testid={`card-car-${car.id}`}>
      <CardHeader className="p-0">
        <div className="aspect-video overflow-hidden bg-muted">
          <img
            src={car.image}
            alt={`${car.name} exterior`}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      </CardHeader>
      <CardContent className="p-6">
        <div className="flex items-start justify-between gap-2 mb-2">
          <div>
            <h3 className="font-heading font-bold text-2xl mb-1" data-testid={`text-car-name-${car.id}`}>
              {car.name}
            </h3>
            <p className="text-sm text-muted-foreground">{car.tagline}</p>
          </div>
          <Badge variant="secondary" className="flex items-center gap-1">
            {car.type === "electric" ? <Zap className="w-3 h-3" /> : <Fuel className="w-3 h-3" />}
            <span className="capitalize text-xs">{car.type}</span>
          </Badge>
        </div>
        <p className="text-lg font-semibold text-primary mb-4" data-testid={`text-price-${car.id}`}>
          Starting at {formatPrice(car.price)}
        </p>
        <p className="text-sm text-muted-foreground line-clamp-2">{car.description}</p>
      </CardContent>
      <CardFooter className="p-6 pt-0 flex gap-3">
        <Link href={`/models/${car.id}`} className="flex-1">
          <Button variant="default" className="w-full" data-testid={`button-view-details-${car.id}`}>
            View Details
          </Button>
        </Link>
        <Link href="/book">
          <Button variant="outline" data-testid={`button-book-${car.id}`}>
            Book
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
