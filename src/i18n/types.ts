export interface Job {
	role: string;
	company: string;
	place: string;
	period: string;
	bullets: string[];
	tags: string[];
}

export interface SkillGroup {
	title: string;
	items: string[];
}

export interface Project {
	title: string;
	kind: string;
	description: string;
	tags: string[];
}

export interface Content {
	meta: { title: string; description: string };
	nav: {
		about: string;
		experience: string;
		skills: string;
		projects: string;
		contact: string;
		switchLabel: string;
		switchAria: string;
	};
	hero: {
		greeting: string;
		role: string;
		tagline: string;
		location: string;
		contactCta: string;
		cvCta: string;
		cvFile: string;
		photoAlt: string;
		facts: { value: string; label: string }[];
	};
	about: { title: string; paragraphs: string[] };
	experience: { title: string; jobs: Job[] };
	skills: { title: string; groups: SkillGroup[] };
	projects: { title: string; items: Project[] };
	education: { title: string; degree: string; school: string; date: string; note: string };
	contact: { title: string; text: string; emailLabel: string };
	footer: string;
}
