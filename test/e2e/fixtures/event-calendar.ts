import { readdir } from "node:fs/promises";

export async function readEventCalendar() {
	const entries = await readdir(
		new URL("../../../src/content/Events/", import.meta.url),
	);
	const files = entries.filter((file) => file.endsWith(".md")).sort();
	const dates = [...new Set(files.map((file) => file.slice(0, 10)))];
	const upcomingDate = dates.at(-2);
	if (dates.length < 3 || !upcomingDate) {
		throw new Error(
			"Event tests need events on at least three different dates",
		);
	}

	// Keep both sections populated as the event calendar changes.
	const now = new Date(`${upcomingDate}T12:00:00Z`);
	return { files, now };
}
