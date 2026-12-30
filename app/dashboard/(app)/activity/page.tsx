import Link from "next/link";
import PageTitle from "@/components/dashboard/PageTitle";
import { requirePage } from "@/lib/admin/auth";
import { readActivity } from "@/lib/cms/store";
import { when } from "@/lib/cms/when";

const SIZE = 50;

export default async function ActivityPage({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  await requirePage();
  const page = Math.min(20, Math.max(1, Math.floor(Number((await searchParams).page)) || 1));
  const items = await readActivity(SIZE + 1, (page - 1) * SIZE);
  return (
    <div className="max-w-4xl">
      <PageTitle title="Activity">Who changed what, and when. The last 1,000 actions are kept. Times are in Sydney time.</PageTitle>
      {items.length === 0 ? <p className="bg-white border border-linen rounded-lg p-8 text-sm">No activity yet.</p> : (
        <ul className="bg-white border border-linen rounded-lg divide-y divide-linen">
          {items.slice(0, SIZE).map((a, i) => (
            <li key={i} className="px-4 py-3 text-sm md:grid md:grid-cols-[13rem_1fr] gap-4">
              <span className="block text-bark/70">{when(a.at)}</span>
              <span className="block min-w-0 break-words"><span className="font-medium">{a.by}</span>: {a.action}, {a.target}</span>
            </li>
          ))}
        </ul>
      )}
      <div className="flex gap-6 mt-5 text-sm">
        {page > 1 && <Link className="underline underline-offset-4" href={`/dashboard/activity?page=${page - 1}`}>Newer</Link>}
        {items.length > SIZE && <Link className="underline underline-offset-4" href={`/dashboard/activity?page=${page + 1}`}>Older</Link>}
      </div>
    </div>
  );
}
