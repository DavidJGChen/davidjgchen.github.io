import { profile } from '../settings'
import { template } from '../settings'

export function highlightAuthor(authors: string): string{
	const author = authors.split(', ')
	if (author.includes(profile.author_name)){
		return authors.replace(profile.author_name, `<span class='font-medium underline'>${profile.author_name}</span>`)
	}
	return authors
}

export function trimExcerpt(excerpt: string): string {
	const excerptLength = template.excerptLength
	return excerpt.length > excerptLength ? `${excerpt.substring(0, excerptLength)}...` : excerpt
}

// Sort key for CV-style `time` strings like "2021 - 2025", "2025 - Present", or "2020".
// Ongoing entries sort first; otherwise by end year, then start year.
const PRESENT = ['present', 'now', 'current', 'today']
function timeKey(time: string): [number, number] {
	const parts = time.split(/\s*[-–]\s*/).map((p) => p.trim().toLowerCase())
	const year = (p: string | undefined) => {
		if (!p) return NaN
		if (PRESENT.includes(p)) return Infinity
		const m = p.match(/\d{4}/)
		return m ? Number(m[0]) : NaN
	}
	const start = year(parts[0])
	const end = parts.length > 1 ? year(parts[parts.length - 1]) : start
	return [Number.isNaN(end) ? -Infinity : end, Number.isNaN(start) ? -Infinity : start]
}

/** Returns a new array sorted newest-first by `time`. Doesn't mutate the input. */
export function sortByTimeDesc<T extends { time: string }>(items: readonly T[]): T[] {
	return [...items].sort((a, b) => {
		const [ae, as] = timeKey(a.time)
		const [be, bs] = timeKey(b.time)
		return be - ae || bs - as
	})
}

/**
 * Stable anchor id for a project card on /papers (e.g. "/papers#misalignment").
 * Uses the PDF file name, falling back to a slug of the title, so ids don't
 * shift when projects are added or reordered.
 */
export function projectAnchor(project: { title: string; link?: string }): string {
	const fromLink = project.link?.split(/[?#]/)[0].split('/').pop()?.replace(/\.[a-z0-9]+$/i, '')
	const base = fromLink || project.title
	return base
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-+|-+$/g, '')
}
