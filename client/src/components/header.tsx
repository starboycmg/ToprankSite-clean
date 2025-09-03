import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { useTheme } from "./theme-provider";
import { Menu, Moon, Sun, X } from "lucide-react";

export function Header() {
  const [location, setLocation] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { theme, setTheme } = useTheme();

  const navigation = [
    { name: "Home", href: "/" },
    { name: "Products", href: "/products" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
    { name: "Distributors", href: "/distributor" },
  ];

  const isCurrentPage = (href: string) => {
    if (href === "/" && location === "/") return true;
    if (href !== "/" && location.startsWith(href)) return true;
    return false;
  };

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-14 sm:h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2" data-testid="logo-link">
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-primary rounded-lg flex items-center justify-center text-primary-foreground font-bold text-sm sm:text-lg">
              CS
            </div>
            <div className="flex flex-col">
              <span className="font-semibold text-sm sm:text-base">C‑SUCCESS</span>
              <span className="text-xs sm:text-sm text-muted-foreground">MULTISERVICE LTD</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-6 xl:space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`text-sm font-medium transition-colors px-2 xl:px-3 py-2 rounded-md ${
                  isCurrentPage(item.href)
                    ? "current-page"
                    : "hover:text-primary"
                }`}
                data-testid={`nav-${item.name.toLowerCase()}`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* CTA and Theme Toggle */}
          <div className="flex items-center space-x-2 sm:space-x-4">
            {/* Theme Toggle */}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setTheme(theme === "light" ? "dark" : "light")}
              data-testid="theme-toggle"
              className="p-2"
            >
              <Sun className="h-3 w-3 sm:h-4 sm:w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute h-3 w-3 sm:h-4 sm:w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
              <span className="sr-only">Toggle theme</span>
            </Button>

            <Button 
              className="hidden lg:inline-flex hover-scale text-xs sm:text-sm transition-all duration-300" 
              onClick={() => setLocation('/contact')}
              data-testid="find-retailer-button"
              size="sm"
            >
              Find Retailer
            </Button>

            {/* Mobile Menu Toggle */}
            <Button
              variant="ghost"
              size="sm"
              className="lg:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-testid="mobile-menu-toggle"
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4 sm:h-5 sm:w-5" />
              ) : (
                <Menu className="h-4 w-4 sm:h-5 sm:w-5" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="lg:hidden py-4 sm:py-6 border-t border-border animate-in slide-in-from-top duration-300 bg-gradient-to-br from-background/95 to-secondary/20 backdrop-blur-md" data-testid="mobile-menu">
            <div className="flex flex-col space-y-2 sm:space-y-3">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`text-base sm:text-lg font-medium transition-colors px-4 py-3 rounded-md ${
                    isCurrentPage(item.href)
                      ? "current-page"
                      : "hover:text-primary"
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                  data-testid={`mobile-nav-${item.name.toLowerCase()}`}
                >
                  {item.name}
                </Link>
              ))}
              <Button 
                className="mt-4 mx-3 text-base hover-scale transition-all duration-300" 
                onClick={() => {setLocation('/contact'); setMobileMenuOpen(false);}}
                data-testid="mobile-find-retailer" 
                size="default"
              >
                Find Retailer
              </Button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
