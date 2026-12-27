/* eslint-disable */
// @ts-nocheck
import Button from "@/components/ui/Button";

const primaryButton = {
  text: "Call 951-285-6103",
  href: "tel:951-285-6103"
};
const secondaryButton = {
  text: "Get a Quote",
  href: "/contact"
};

const HeroInline = () => {
  return (
    <section aria-label="Hero section" className="relative pt-24 sm:pt-28 lg:pt-28 pb-8 lg:pb-12 min-h-[calc(100vh-5rem)] flex flex-col justify-center bg-background overflow-hidden">
      <div className="w-content-width mx-auto grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] gap-8 lg:gap-10 xl:gap-12 items-center my-auto">
        <div className="flex flex-col items-start gap-4 text-left">
          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-foreground tracking-tight leading-tight">
            Custom, New & Used Shipping Containers in the Inland Empire
          </h1>
          <p className="text-base sm:text-lg lg:text-xl text-accent font-medium max-w-xl">
            Built to your specs. Delivered across California, Arizona, and Nevada. Available 24/7
          </p>
          <div className="flex flex-row flex-wrap items-center justify-start gap-3 sm:gap-4 mt-2">
            <Button text={primaryButton.text} href={primaryButton.href} variant="primary" />
            <Button text={secondaryButton.text} href={secondaryButton.href} variant="secondary" />
          </div>
        </div>

        <div className="w-full">
          <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden border border-[#007bff]/40 bg-card shadow-[0_24px_64px_-16px_rgba(0,123,255,0.28)]">
            <img
              src="https://storage.googleapis.com/webild/users/user_3CAbs2mtVAarsbwSrty8hTuKmCw/uploaded-1798407828532-zg2ddu14.png"
              alt="California Container Works shipping container mural at sunset with blue underglow lighting"
              className="w-full h-full object-cover object-[50%_68%] block"
              loading="eager"
            />
            <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-foreground/10" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default function HeroSection() {
  return (
    <div data-webild-section="hero" data-section="hero" id="hero">
      <HeroInline />
    </div>
  );
}
