// Shown when /projects/[slug] calls notFound(). Same built-in 404 page as
// before (status 404, noindex added by Next.js); only the title is specific.
export { default } from "next/dist/client/components/builtin/not-found";

export const metadata = {
  title: "Project not found — ADA Design",
};
