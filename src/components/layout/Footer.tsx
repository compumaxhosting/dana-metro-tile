import Image from "next/image";
import Link from "@/components/TargetBlankLink";
import { FaFacebookF, FaInstagram, FaTiktok } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-premium-black text-white font-sans">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
          {/* Left */}
          <div className="flex flex-col items-start mb-8">
            <Link href="/" className="relative block h-[78px] w-[200px] lg:h-[80px] lg:w-[300px]">
              <Image
                src="/eg.png"
                alt="Metro Group Construction Tiles & Stones NJ"
                fill
                sizes="(max-width: 1024px) 200px, 300px"
                className="object-contain object-left brightness-0 invert"
                priority
              />
            </Link>
            <p className="mt-4 max-w-sm text-sm text-gray-300 leading-7">
              <Link href="/" className="hover:text-premium-beige transition-colors duration-300">
                Metro Group Construction Tiles & Stones NJ
              </Link>
              {" — tiles, stones, and masonry crafted with precision and installed with enduring care across New Jersey."}
            </p>
          </div>

          {/* Navigation */}
          <div className="md:mx-auto">
            <h3 className="mx-auto mb-8 max-w-[280px] text-center text-xs uppercase tracking-[0.35em] text-premium-beige">
              Navigate
            </h3>

            <ul className="grid max-w-[280px] grid-cols-2 gap-x-8 gap-y-4 text-gray-300">
              {[
                { label: "Home", href: "/" },
                { label: "Services", href: "/services" },
                { label: "Gallery", href: "/gallery" },
                { label: "About", href: "/about" },
                { label: "Sitemap", href: "/sitemap" },
                { label: "Contact", href: "/contact" },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="hover:text-premium-beige transition-colors duration-300"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="uppercase tracking-[0.35em] text-xs text-premium-beige mb-8">
              Contact
            </h3>

            <div className="space-y-5 text-gray-300">
              <a href="tel:+15512067097" className="block hover:text-premium-beige transition-colors">
                551 206 7097
              </a>

              <a href="mailto:info@metrogroupconstruction.com " className="block break-words md:break-all lg:break-normal hover:text-premium-beige transition-colors">
                info@metrogroupconstruction.com 
              </a>

              <p>Wayne, NJ · By appointment</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[12px] uppercase tracking-[0.35em] text-gray-500 text-center md:text-left">
            © 2026{" "}
            <Link href="/" className="hover:text-premium-beige transition-colors duration-300">
              Metro Group Construction Tiles & Stones NJ
            </Link>
            . All Rights Reserved.
          </p>

          <div className="flex items-center gap-4">
            <a
              href="https://www.instagram.com/tiles.stones.masonry.nj/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 text-white shadow-[0_0_10px_rgba(225,48,108,0.2)] transition-all duration-300 hover:scale-110 hover:shadow-[0_0_16px_rgba(225,48,108,0.35)]"
            >
              <FaInstagram aria-hidden="true" />
            </a>

            <a
              href="https://www.facebook.com/profile.php?id=61594003410457"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1877F2] text-white shadow-[0_0_10px_rgba(24,119,242,0.2)] transition-all duration-300 hover:scale-110 hover:shadow-[0_0_16px_rgba(24,119,242,0.35)]"
            >
              <FaFacebookF aria-hidden="true" />
            </a>

            <a
              href="https://www.tiktok.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok"
              className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#25F4EE] bg-black text-white shadow-[2px_2px_0_#FE2C55] drop-shadow-[0_0_5px_rgba(37,244,238,0.3)] transition-all duration-300 hover:scale-110 hover:drop-shadow-[0_0_8px_rgba(37,244,238,0.45)]"
            >
              <FaTiktok aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;