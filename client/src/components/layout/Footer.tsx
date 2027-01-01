import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { NAV_ITEMS, SITE_CONTACT, SOCIAL_LINKS } from "@/data/site";

export function Footer() {
  return (
    <footer className="w-full bg-primary text-white lg:min-h-[498px]">
      <div className="mx-auto w-full max-w-[1413px] px-5 py-12 sm:px-8 lg:px-10 lg:pt-[45px] lg:pb-[64px]">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:flex lg:items-start lg:gap-[clamp(32px,7.65vw,114px)]">
          {/* Brand */}
          <div className="flex flex-col items-start gap-5 lg:w-[clamp(260px,24.41vw,364px)] lg:shrink-0">
            <Link
              href="/"
              aria-label="BelTech Solutions home"
              className="rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <Image
                src="/images/beltech-logo-footer.png"
                alt="BelTech Solutions"
                width={101}
                height={101}
                className="h-[101px] w-[101px] rounded-full object-cover"
              />
            </Link>
            <p className="max-w-[268px] text-[15px] font-normal leading-[1.21] text-white">
              Empowering African businesses with tailored ERP, corporate team
              training, automation, and digital solutions. Based in Addis Ababa,
              serving businesses across Africa.
            </p>
            <ul className="flex flex-wrap items-center gap-4" aria-label="Social media links">
              {SOCIAL_LINKS.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    aria-label={social.label}
                    className="flex h-6 w-6 items-center justify-center rounded-full bg-white transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <Image
                      src={social.icon}
                      alt=""
                      width={social.width}
                      height={social.height}
                      className="object-contain"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Right 3 columns */}
          <div className="contents lg:grid lg:flex-1 lg:grid-cols-[minmax(77px,auto)_minmax(0,227fr)_minmax(0,251fr)] lg:items-start lg:gap-[clamp(32px,10.06vw,150px)]">
            {/* Explore */}
            <nav aria-label="Footer navigation" className="flex flex-col gap-[7px]">
              <h2 className="text-[16px] font-bold leading-[1.7] text-white">
                Explore
              </h2>
              <ul className="flex flex-col gap-[7px]">
                {NAV_ITEMS.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="rounded-sm text-[16px] font-medium leading-[1.7] text-white transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Contact */}
            <div className="flex flex-col gap-5">
              <h2 className="text-[16px] font-bold leading-[1.7] text-white">
                Contact
              </h2>
              <ul className="flex flex-col gap-5 text-[16px] font-medium leading-[1.7] text-white">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-1 h-5 w-5 shrink-0" aria-hidden="true" />
                  <span className="max-w-[227px]">{SITE_CONTACT.address}</span>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="mt-1 h-5 w-5 shrink-0" aria-hidden="true" />
                  <div className="flex flex-col">
                    {SITE_CONTACT.phones.map((phone) => (
                      <a
                        key={phone}
                        href={`tel:${phone.replace(/\s+/g, "")}`}
                        className="rounded-sm hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                      >
                        {phone}
                      </a>
                    ))}
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="mt-1 h-5 w-5 shrink-0" aria-hidden="true" />
                  <a
                    href={`mailto:${SITE_CONTACT.email}`}
                    className="break-all rounded-sm hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    {SITE_CONTACT.email}
                  </a>
                </li>
              </ul>
            </div>

            {/* Try Our ERP System */}
            <div className="flex max-w-[251px] flex-col gap-5">
              <h2 className="text-[16px] font-bold leading-[1.7] text-white">
                Try Our ERP System
              </h2>
              <p className="text-[16px] font-medium leading-[1.7] text-white">
                Experience our ERP platform in action.
              </p>
              <Button href="#" variant="footer">
                Watch Live Demo
              </Button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
