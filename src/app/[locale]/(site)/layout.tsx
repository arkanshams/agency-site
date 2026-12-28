import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";
import { FloatingContact } from "@/components/site/floating-contact";
import { CookieConsent } from "@/components/site/cookie-consent";
import { Analytics } from "@/components/site/analytics";
import { SampleNotice } from "@/components/site/sample-notice";
import { getTestimonials } from "@/lib/queries";
import { isSampleTestimonial } from "@/lib/sample-content";
import { getContact, getContentMode } from "@/lib/settings";

export default async function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [contact, content, testimonials] = await Promise.all([
    getContact(),
    getContentMode(),
    getTestimonials(),
  ]);
  return (
    <div className="flex min-h-screen flex-col">
      {content.placeholder && (
        <SampleNotice sampleReviews={testimonials.every(isSampleTestimonial)} />
      )}
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <FloatingContact
        phone={contact.phone}
        telegram={contact.telegram}
        whatsapp={contact.whatsapp}
      />
      <CookieConsent />
      <Analytics
        gaId={process.env.NEXT_PUBLIC_GA_ID || undefined}
        clarityId={process.env.NEXT_PUBLIC_CLARITY_ID || undefined}
      />
    </div>
  );
}
