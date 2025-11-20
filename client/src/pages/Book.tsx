import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BookingForm from "@/components/BookingForm";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, Calendar, MapPin, Mail } from "lucide-react";
import { Link } from "wouter";
import type { InsertBooking } from "@shared/schema";
import { carData } from "@/lib/carData";

export default function Book() {
  const [bookingSubmitted, setBookingSubmitted] = useState(false);
  const [bookingData, setBookingData] = useState<InsertBooking | null>(null);

  const handleSubmit = (data: InsertBooking) => {
    // todo: remove mock functionality
    console.log("Booking submitted:", data);
    setBookingData(data);
    setBookingSubmitted(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const selectedCar = bookingData ? carData.find((car) => car.id === bookingData.modelId) : null;

  if (bookingSubmitted && bookingData) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />

        <main className="flex-1 pt-16 md:pt-20 py-12 md:py-16">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <Card>
              <CardHeader className="text-center pb-6">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Check className="w-8 h-8 text-primary" />
                </div>
                <CardTitle className="font-heading text-3xl mb-2">Booking Confirmed!</CardTitle>
                <CardDescription className="text-base">
                  Your test drive has been scheduled. We'll send a confirmation email shortly.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="bg-accent/50 rounded-lg p-6 space-y-4">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Booking Reference</p>
                    <p className="font-mono font-semibold text-lg" data-testid="text-booking-reference">
                      {Math.random().toString(36).substring(2, 10).toUpperCase()}
                    </p>
                  </div>

                  <div className="border-t border-border pt-4 space-y-3">
                    {selectedCar && (
                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <span className="text-sm">🚗</span>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Model</p>
                          <p className="font-semibold" data-testid="text-confirmed-model">{selectedCar.name}</p>
                        </div>
                      </div>
                    )}

                    <div className="flex items-start gap-3">
                      <Calendar className="w-5 h-5 text-muted-foreground mt-1" />
                      <div>
                        <p className="text-sm text-muted-foreground">Date</p>
                        <p className="font-semibold" data-testid="text-confirmed-date">
                          {new Date(bookingData.preferredDate).toLocaleDateString("en-US", {
                            weekday: "long",
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          })}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-muted-foreground mt-1" />
                      <div>
                        <p className="text-sm text-muted-foreground">Location</p>
                        <p className="font-semibold" data-testid="text-confirmed-location">{bookingData.dealership}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Mail className="w-5 h-5 text-muted-foreground mt-1" />
                      <div>
                        <p className="text-sm text-muted-foreground">Contact</p>
                        <p className="font-semibold">{bookingData.customerName}</p>
                        <p className="text-sm text-muted-foreground">{bookingData.email}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-card border border-card-border rounded-lg p-6">
                  <h3 className="font-semibold mb-3">What's Next?</h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                      <span>You'll receive a confirmation email within 24 hours</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                      <span>A Volvo specialist will contact you to confirm details</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                      <span>Please bring a valid driver's license to your appointment</span>
                    </li>
                  </ul>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <Link href="/" className="flex-1">
                    <Button variant="outline" className="w-full" data-testid="button-back-home">
                      Back to Home
                    </Button>
                  </Link>
                  <Link href="/models" className="flex-1">
                    <Button className="w-full" data-testid="button-explore-models">
                      Explore More Models
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>

        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 pt-16 md:pt-20 py-12 md:py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="font-heading font-bold text-4xl md:text-5xl mb-4">Book a Test Drive</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Experience Scandinavian luxury firsthand. Schedule your test drive at a dealership near you.
            </p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="font-heading text-2xl">Schedule Your Visit</CardTitle>
              <CardDescription>
                Fill out the form below and we'll confirm your appointment within 24 hours.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <BookingForm onSubmit={handleSubmit} />
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
}
