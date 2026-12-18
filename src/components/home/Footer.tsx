import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { FaFacebookF, FaInstagram, FaXTwitter } from "react-icons/fa6";

const footerLinks = {
  quickLinks: [
    { label: "Home", href: "/" },
    { label: "Shop Groceries", href: "/shop" },
    { label: "About Us", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  categories: [
    { label: "Fruits & Vegetables", href: "/shop?category=fruits" },
    { label: "Dairy & Eggs", href: "/shop?category=dairy" },
    { label: "Meat & Seafood", href: "/shop?category=meat" },
    { label: "Bakery", href: "/shop?category=bakery" },
  ],
  support: [
    { label: "Help Center", href: "/help" },
    { label: "FAQs", href: "/faq" },
    { label: "Shipping Policy", href: "/shipping-policy" },
    { label: "Privacy Policy", href: "/privacy-policy" },
  ],
};

const socialLinks = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/bhola.nath.bala.2024/",
    Icon: FaFacebookF,
  },
  { name: "Instagram", href: "#", Icon: FaInstagram },
  { name: "Twitter", href: "#", Icon: FaXTwitter },
];

function FooterLinkGroup({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <h3 className="mb-5 font-semibold">{title}</h3>

      <ul className="space-y-3">
        {links.map((link) => (
          <li key={link.label}>
            <Link
              href={link.href}
              className="text-sm text-muted-foreground transition-colors hover:text-green-600">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="bg-green-50/80 dark:bg-green-950/10">
      <div className="shrink-0 border-t-2  mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Main Footer */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="mb-5 inline-flex items-center gap-2">
              <Image
                src="/images/greenBasket.png"
                alt="GreenBasket Logo"
                width={42}
                height={42}
                priority
                className="size-10 object-contain"
              />

              <span className="text-2xl font-bold tracking-tight">
                Green<span className="text-green-600">Basket</span>
              </span>
            </Link>

            <p className="max-w-sm text-sm leading-7 text-muted-foreground">
              Your everyday grocery partner. Shop fresh products, discover great
              deals, and get quality groceries delivered to your door.
            </p>

            {/* Social Links */}
            <div className="mt-6 flex items-center gap-3">
              {socialLinks.map(({ name, href, Icon }) => (
                <Link
                  key={name}
                  href={href}
                  aria-label={name}
                  className="flex size-10 items-center justify-center rounded-full border bg-background text-muted-foreground transition-all duration-300 hover:-translate-y-1 hover:border-green-600 hover:bg-green-600 hover:text-white">
                  <Icon size={18} />
                </Link>
              ))}
            </div>
          </div>

          {/* Footer Link Groups */}
          <FooterLinkGroup title="Quick Links" links={footerLinks.quickLinks} />

          <FooterLinkGroup title="Categories" links={footerLinks.categories} />

          <FooterLinkGroup
            title="Customer Support"
            links={footerLinks.support}
          />
        </div>

        {/* Contact Information */}
        <div className="mt-12 grid gap-4 rounded-2xl border bg-background p-5 sm:grid-cols-3">
          <div className="flex items-center gap-3">
            <MapPin className="shrink-0 text-green-600" size={20} />
            <span className="text-sm text-muted-foreground">
              Fresh groceries, delivered to your door
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Mail className="shrink-0 text-green-600" size={20} />
            <span className="text-sm text-muted-foreground">
              Customer support
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Phone className="shrink-0 text-green-600" size={20} />
            <span className="text-sm text-muted-foreground">
              We&apos;re here to help
            </span>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t pt-6 text-center sm:flex-row sm:text-left">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} GreenBasket. All rights reserved.
          </p>

          <Link
            href="/shop"
            className="inline-flex items-center gap-1 text-sm font-medium text-green-600 transition-colors hover:text-green-700">
            Start Shopping
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </footer>
  );
}
