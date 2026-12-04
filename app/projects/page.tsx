import { getProjects } from "@/lib/admin/kv";
import ProjectsClient from "./ProjectsClient";
import { absoluteUrl, pageOpenGraph, pageTwitter } from "@/lib/site";

const title = "Architecture Projects in Sydney & NSW | ADA Design";
const description =
  "Browse ADA Design projects across NSW: single and double storey homes, dual occupancies, granny flats, townhouses, medical centres and industrial sites.";

// Canonical stays /projects even when filtered with ?category=…
export const metadata = {
  title,
  description,
  alternates: { canonical: absoluteUrl("/projects") },
  openGraph: pageOpenGraph("/projects", title, description),
  twitter: pageTwitter(title, description),
};

export const dynamic = "force-dynamic";

export default async function ProjectsPage() {
  const projects = await getProjects();
  return <ProjectsClient projects={projects} />;
}
