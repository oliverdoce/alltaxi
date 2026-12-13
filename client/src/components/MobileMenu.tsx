import { useState } from "react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Menu, Truck, Package, Home as HomeIcon, HelpCircle, Phone, Mail, MapPin, Recycle, Clock } from "lucide-react";

export default function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);

  const handleNavigation = (href: string) => {
    setIsOpen(false);
    // Small delay to let the sheet close animation start
    setTimeout(() => {
      const targetId = href.replace("#", "");
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }, 300);
  };

  const menuItems = [
    { icon: Recycle, label: "Tjänster", href: "#tjanster" },
    { icon: Package, label: "Priser", href: "#priser" },
    { icon: MapPin, label: "Områden", href: "#omraden" },
    { icon: HelpCircle, label: "FAQ", href: "#faq" },
    { icon: Mail, label: "Kontakt", href: "#kontakt" },
  ];

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="h-10 w-10 flex-shrink-0 md:hidden text-[#2D5016] hover:bg-[#2D5016]/10"
        >
          <Menu className="w-6 h-6" />
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-80 flex flex-col bg-[#FEFDF8]">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <div className="w-10 h-10 bg-[#2D5016] rounded-full flex items-center justify-center">
              <Truck className="w-5 h-5 text-white" />
            </div>
            <span className="text-2xl font-bold text-[#2D5016]" style={{ fontFamily: "'Playfair Display', serif" }}>
              Alltaxi
            </span>
          </SheetTitle>
          <SheetDescription className="text-[#1F2937]/60">
            Bortforsling & Avfallshantering i Örebro
          </SheetDescription>
        </SheetHeader>

        <div className="mt-6 space-y-6 overflow-y-auto flex-1 pr-2">
          {/* Navigation Menu */}
          <nav className="space-y-1">
            {menuItems.map((item, index) => (
              <Button
                key={index}
                variant="ghost"
                className="w-full justify-start text-left h-12 text-[#1F2937] hover:bg-[#2D5016]/10 hover:text-[#2D5016]"
                onClick={() => handleNavigation(item.href)}
              >
                <item.icon className="w-5 h-5 mr-3 text-[#84A98C]" />
                {item.label}
              </Button>
            ))}
          </nav>

          {/* Divider */}
          <div className="border-t border-[#2D5016]/10" />

          {/* Contact Info */}
          <div className="space-y-4 px-2">
            <h3 className="text-sm font-semibold text-[#2D5016] uppercase tracking-wider">Kontakta oss</h3>
            <a href="tel:076-7748020" className="flex items-center gap-3 text-[#1F2937] hover:text-[#2D5016] transition-colors">
              <div className="w-10 h-10 bg-[#FACC15] rounded-full flex items-center justify-center flex-shrink-0">
                <Phone className="w-5 h-5 text-[#1F2937]" />
              </div>
              <div>
                <p className="text-xs text-[#1F2937]/60">Ring oss</p>
                <p className="font-bold">076-7748020</p>
              </div>
            </a>
            <div className="flex items-center gap-3 text-[#1F2937]">
              <div className="w-10 h-10 bg-[#2D5016]/10 rounded-full flex items-center justify-center flex-shrink-0">
                <MapPin className="w-5 h-5 text-[#2D5016]" />
              </div>
              <div>
                <p className="text-xs text-[#1F2937]/60">Baserade i</p>
                <p className="font-semibold">Örebro</p>
              </div>
            </div>
            <div className="flex items-center gap-3 text-[#1F2937]">
              <div className="w-10 h-10 bg-[#2D5016]/10 rounded-full flex items-center justify-center flex-shrink-0">
                <Clock className="w-5 h-5 text-[#2D5016]" />
              </div>
              <div>
                <p className="text-xs text-[#1F2937]/60">Snabb service</p>
                <p className="font-semibold">Ofta samma dag</p>
              </div>
            </div>
          </div>

          {/* CTA Button */}
          <div className="px-2">
            <Button
              className="w-full bg-[#FACC15] hover:bg-[#EAB308] text-[#1F2937] font-bold py-6 rounded-full"
              onClick={() => handleNavigation("#kontakt")}
            >
              <Phone className="w-5 h-5 mr-2" />
              Boka hämtning
            </Button>
          </div>

          {/* Footer */}
          <div className="pt-6 border-t border-[#2D5016]/10">
            <p className="text-xs text-[#1F2937]/40 text-center">
              © {new Date().getFullYear()} Alltaxi
              <br />
              Professionell bortforsling i Örebro
            </p>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
