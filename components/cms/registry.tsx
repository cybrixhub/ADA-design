import FeaturedProjects from "@/components/FeaturedProjects";
import MapSection from "@/components/MapSection";
import ProjectMarquee from "@/components/ProjectMarquee";
import Testimonials from "@/components/Testimonials";
import ProjectsClient from "@/app/projects/ProjectsClient";
import { BlogHero, BlogList } from "@/components/cms/blog";
import { ContactHeader, ContactSteps } from "@/components/cms/contact";
import ContactMain from "@/components/cms/ContactMain";
import { HomeCta, HomeHero, ProcessSteps, Values } from "@/components/cms/home";
import { Credentials, LinkPanels, ProfileHero, Quote, SplitLead, SplitText, TextImage } from "@/components/cms/profile";
import { Faqs, RelatedServices, ServiceCovers, ServiceCta, ServiceHero, ServiceProcess, ServiceScope, ServiceWhy } from "@/components/cms/service";
import { ApprovalCards, CenteredCta, Delivery, PageHero, ServiceCards, TextCards } from "@/components/cms/services";
import { BuildingTypes, ServiceTiles, StudioCta, StudioHeader, StudioStory, Timeline } from "@/components/cms/studio";
import { getCachedProjects, getPosts, getServiceLinks, getSet } from "@/lib/cms/content";
import type { Section } from "@/lib/cms/types";

type Render = (props: { s: Section }) => React.ReactNode | Promise<React.ReactNode>;

// The website component for each section type in lib/cms/fields.ts.
const SECTION_COMPONENTS: Record<string, Render> = {
  "home-hero": HomeHero,
  marquee: async ({ s }) => <ProjectMarquee s={s} projects={await getCachedProjects()} />,
  map: async ({ s }) => <MapSection s={s} projects={await getCachedProjects()} />,
  testimonials: async () => <Testimonials s={(await getSet("testimonials")).sections?.[0] ?? {}} />,
  featured: async ({ s }) => <FeaturedProjects s={s} projects={await getCachedProjects()} />,
  steps: ProcessSteps,
  values: Values,
  "home-cta": HomeCta,
  "studio-header": StudioHeader,
  "studio-story": StudioStory,
  "service-tiles": ServiceTiles,
  "building-types": BuildingTypes,
  timeline: Timeline,
  "studio-cta": StudioCta,
  "profile-hero": ProfileHero,
  "split-text": SplitText,
  "split-lead": SplitLead,
  "text-image": TextImage,
  quote: Quote,
  credentials: Credentials,
  "link-panels": LinkPanels,
  "page-hero": PageHero,
  "service-cards": ServiceCards,
  "approval-cards": ApprovalCards,
  delivery: Delivery,
  "text-cards": TextCards,
  "centered-cta": CenteredCta,
  "service-hero": ServiceHero,
  "service-covers": ServiceCovers,
  "service-scope": ServiceScope,
  "service-process": ServiceProcess,
  "service-why": ServiceWhy,
  faqs: Faqs,
  related: async ({ s }) => {
    const all = await getServiceLinks();
    const slugs: string[] = s.services ?? [];
    return <RelatedServices s={s} related={slugs.flatMap((slug) => all.filter((x) => x.slug === slug))} />;
  },
  "service-cta": ServiceCta,
  "projects-list": async ({ s }) => <ProjectsClient s={s} projects={await getCachedProjects()} />,
  "contact-header": ContactHeader,
  "contact-main": ContactMain,
  "contact-steps": ContactSteps,
  "blog-hero": BlogHero,
  "blog-list": async ({ s }) => <BlogList s={s} posts={await getPosts()} />,
};

export function Sections({ sections }: { sections: Section[] }) {
  return (
    <>
      {sections.filter((s) => !s.hidden).map((s) => {
        const Component = SECTION_COMPONENTS[s.type];
        return Component ? <Component key={s.id} s={s} /> : null;
      })}
    </>
  );
}
