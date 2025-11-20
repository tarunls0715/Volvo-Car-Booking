import { Link } from "wouter";
import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-card border-t border-card-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="font-heading font-bold text-2xl tracking-wider">VOLVO</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Scandinavian luxury meets innovative safety technology. Experience the Volvo difference.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Models</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/models">
                  <span className="text-sm text-muted-foreground hover:text-primary cursor-pointer transition-colors">
                    All Models
                  </span>
                </Link>
              </li>
              <li>
                <span className="text-sm text-muted-foreground">SUVs</span>
              </li>
              <li>
                <span className="text-sm text-muted-foreground">Sedans</span>
              </li>
              <li>
                <span className="text-sm text-muted-foreground">Electric</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Company</h3>
            <ul className="space-y-2">
              <li>
                <span className="text-sm text-muted-foreground hover:text-primary cursor-pointer transition-colors">
                  About Us
                </span>
              </li>
              <li>
                <span className="text-sm text-muted-foreground hover:text-primary cursor-pointer transition-colors">
                  Sustainability
                </span>
              </li>
              <li>
                <span className="text-sm text-muted-foreground hover:text-primary cursor-pointer transition-colors">
                  Innovation
                </span>
              </li>
              <li>
                <span className="text-sm text-muted-foreground hover:text-primary cursor-pointer transition-colors">
                  Contact
                </span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Follow Us</h3>
            <div className="flex gap-4">
              <button className="w-10 h-10 rounded-full bg-accent flex items-center justify-center hover-elevate active-elevate-2 transition-all">
                <Facebook className="w-5 h-5" />
              </button>
              <button className="w-10 h-10 rounded-full bg-accent flex items-center justify-center hover-elevate active-elevate-2 transition-all">
                <Instagram className="w-5 h-5" />
              </button>
              <button className="w-10 h-10 rounded-full bg-accent flex items-center justify-center hover-elevate active-elevate-2 transition-all">
                <Twitter className="w-5 h-5" />
              </button>
              <button className="w-10 h-10 rounded-full bg-accent flex items-center justify-center hover-elevate active-elevate-2 transition-all">
                <Youtube className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">© 2024 Volvo Cars. All rights reserved.</p>
            <div className="flex gap-6">
              <span className="text-sm text-muted-foreground hover:text-primary cursor-pointer transition-colors">
                Privacy Policy
              </span>
              <span className="text-sm text-muted-foreground hover:text-primary cursor-pointer transition-colors">
                Terms of Service
              </span>
              <span className="text-sm text-muted-foreground hover:text-primary cursor-pointer transition-colors">
                Cookie Policy
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
