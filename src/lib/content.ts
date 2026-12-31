import { getCollection } from 'astro:content';

// Drafts are visible while developing and excluded from production builds.
const isVisible = ({ data }: { data: { draft: boolean } }) => import.meta.env.DEV || !data.draft;

const byDateDesc = <T extends { data: { date: Date } }>(a: T, b: T) =>
  b.data.date.valueOf() - a.data.date.valueOf();

export async function getProjects() {
  return (await getCollection('projects', isVisible)).sort(byDateDesc);
}

export async function getPosts() {
  return (await getCollection('blog', isVisible)).sort(byDateDesc);
}

const monthYear = new Intl.DateTimeFormat('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' });

/** Formats a `YYYY-MM` string as e.g. "Mar 2024". */
export function formatMonth(value: string) {
  return monthYear.format(new Date(`${value}-01T00:00:00Z`));
}
