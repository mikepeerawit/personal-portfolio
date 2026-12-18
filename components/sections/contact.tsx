import PageSection from "@/components/page-section";
import ContactEmail from "@/components/contact-email";
import { section } from "@/lib/page-outline";
import { siteIdentity } from "@/lib/site-identity";

const Contact = () => {
  return (
    <PageSection section={section.contact}>
      <p className="text-muted-foreground mb-6">
        Want to say hello, compare notes, or talk about working together?
        Email is the best way to reach me.
      </p>
      <ContactEmail />
      <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
        {siteIdentity.profiles.map((profile) => (
          <li key={profile.url}>
            <a
              href={profile.url}
              target="_blank"
              rel="noopener noreferrer me"
              className="text-foreground/60 hover:text-foreground transition-colors"
            >
              {profile.label} ↗
            </a>
          </li>
        ))}
      </ul>
    </PageSection>
  );
};

export default Contact;
