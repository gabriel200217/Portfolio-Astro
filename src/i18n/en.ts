import type { Content } from './types';

export const en: Content = {
	meta: {
		title: 'Gabriel Chacon — Backend & DevOps Engineer',
		description:
			'Backend & DevOps Engineer with 3+ years designing, deploying, and operating services on AWS and GCP with Python/Django, Node.js/TypeScript, PostgreSQL, Docker, and CI/CD.',
	},
	nav: {
		about: 'About',
		experience: 'Experience',
		skills: 'Skills',
		projects: 'Projects',
		contact: 'Contact',
		switchLabel: 'ES',
		switchAria: 'View in Spanish',
	},
	hero: {
		greeting: "Hi, I'm",
		role: 'Backend & DevOps Engineer',
		tagline:
			'I design, deploy, and operate backend services on AWS and GCP: APIs with Python/Django and Node.js/TypeScript, PostgreSQL, Elasticsearch, Docker, and CI/CD.',
		location: 'Lara, Venezuela · Remote (UTC-4)',
		contactCta: 'Get in touch',
		cvCta: 'Download CV',
		cvFile: 'cv/CV_Gabriel_Chacon_Backend_DevOps_EN.pdf',
		photoAlt: 'Photo of Gabriel Chacon',
		facts: [
			{ value: '3+ years', label: 'running services in production' },
			{ value: 'AWS · GCP', label: 'cloud infrastructure' },
			{ value: 'ES · EN', label: 'native Spanish, professional English' },
		],
	},
	about: {
		title: 'About',
		paragraphs: [
			'I am a Backend & DevOps Engineer with 3+ years of experience designing, developing, and deploying scalable services on the cloud (AWS/GCP). I build REST APIs with Node.js/TypeScript and Python/Django, manage PostgreSQL and Elasticsearch, and run containerized infrastructure with Docker and CI/CD pipelines.',
			'I care about observability, reliability, and security in production: I ship changes with automated tests, validate the result with logs and metrics, and diagnose and resolve incidents. I also administer Linux servers, with backups and snapshots whose restoration I test.',
			'I work remotely with agile teams in the U.S. and LATAM from UTC-4, with full overlap with U.S. Eastern business hours. I collaborate daily with product and AI teams to ship features end to end.',
		],
	},
	experience: {
		title: 'Experience',
		jobs: [
			{
				role: 'Software Engineer (Backend & DevOps)',
				company: 'CORE Communications',
				place: 'Remote · U.S.',
				period: 'Jul 2023 — Present',
				bullets: [
					'Design and maintain scalable backend services and RESTful APIs with Python (Django) and Node.js/TypeScript on AWS and GCP, supporting critical medical interpretation platforms for U.S. clinics.',
					'Containerize services with Docker and automate deployments with CI/CD (Bitbucket Pipelines), automated tests, branching strategies, and infrastructure as code.',
					'Monitor critical services, logs, and metrics in Elasticsearch to diagnose and resolve incidents proactively.',
					'Manage cloud PostgreSQL databases, optimizing queries and response times, and Linux servers with backup and snapshot routines on AWS and GCP.',
					'Collaborate with product and AI engineering teams to ship features end to end.',
				],
				tags: ['Django', 'Node.js', 'TypeScript', 'AWS', 'GCP', 'PostgreSQL', 'Elasticsearch', 'Docker', 'CI/CD'],
			},
			{
				role: 'Odoo Developer',
				company: 'NorthSouthAI',
				place: 'Remote',
				period: 'Dec 2023 — Present',
				bullets: [
					'Develop backend modules and data logic for Odoo ERP (Python/PostgreSQL), focused on data modeling and accounting process automation.',
					'Implement automated data flows across business modules (ETL pattern), reducing manual work and reconciliation errors.',
					'Work directly with business and finance teams (DDD) to turn operational requirements into technical solutions, and build internal APIs with secure data handling.',
				],
				tags: ['Odoo', 'Python', 'PostgreSQL', 'ETL', 'DDD'],
			},
			{
				role: 'Frontend Developer',
				company: 'Marcelo Design',
				place: 'Remote',
				period: 'Feb 2023 — May 2023',
				bullets: [
					'Built high-traffic web applications (e.g. Polyphia) with React.js from UI/UX designs, focused on performance and accessibility (WCAG).',
				],
				tags: ['React', 'JavaScript', 'WCAG'],
			},
			{
				role: 'Full Stack Intern Developer',
				company: 'BEL Corporation',
				place: 'Lara, Venezuela',
				period: 'Sep 2022 — Dec 2022',
				bullets: [
					'Built an internal IT asset management application from scratch (Django + React), designing the database schema and internal APIs to replace manual processes.',
				],
				tags: ['Django', 'React', 'PostgreSQL'],
			},
		],
	},
	skills: {
		title: 'Skills',
		groups: [
			{
				title: 'Backend & APIs',
				items: ['Python (Django)', 'Node.js / TypeScript', 'RESTful APIs', 'Microservices', 'Systems integration', 'Odoo (ERP)'],
			},
			{
				title: 'Cloud',
				items: ['AWS (RDS, S3)', 'Google Cloud (GCP)', 'Infrastructure as code', 'Backups and snapshots'],
			},
			{
				title: 'DevOps',
				items: ['Docker', 'CI/CD (Bitbucket Pipelines)', 'Git (GitHub, Bitbucket)', 'Automated testing', 'Observability and monitoring'],
			},
			{
				title: 'Data & search',
				items: ['PostgreSQL', 'Elasticsearch', 'ETL', 'Data modeling', 'Supabase'],
			},
			{
				title: 'Infrastructure & identity',
				items: ['Linux (RHEL, Ubuntu)', 'Windows Server', 'Hyper-V', 'Active Directory', 'Microsoft Entra ID', 'Veeam · Commvault'],
			},
			{
				title: 'AI & automation',
				items: ['LLMs and prompt engineering', 'AI agents · RAG', 'LangChain', 'Make · Zapier', 'PowerShell', 'Jira'],
			},
			{
				title: 'Frontend',
				items: ['React.js', 'Next.js', 'Vite', 'JavaScript (ES6+)', 'HTML5 · CSS3'],
			},
		],
	},
	projects: {
		title: 'Projects',
		items: [
			{
				title: 'Windows and Linux infrastructure lab',
				kind: 'Personal project',
				description:
					'Windows Server on Hyper-V with Windows and Linux virtual machines. Active Directory domain with users, groups, GPO, DNS, and DHCP; identities in Microsoft Entra ID; backup and recovery with Veeam and Commvault, and high availability with Failover Clustering.',
				tags: ['Hyper-V', 'Active Directory', 'Entra ID', 'Veeam', 'PowerShell'],
			},
			{
				title: 'AI agents and workflow automation',
				kind: 'Applied projects',
				description:
					'AI agents and workflows with OpenAI, Claude, Gemini, and LangChain, connected to Jira, Odoo, and REST APIs through Python, Make, and Zapier, for request handling and knowledge retrieval (RAG) with a human in the loop.',
				tags: ['LangChain', 'OpenAI', 'Python', 'Make', 'Zapier'],
			},
			{
				title: 'Web applications with Supabase',
				kind: 'Personal projects',
				description:
					'My own web applications using Supabase (managed PostgreSQL) as backend and database.',
				tags: ['Supabase', 'PostgreSQL', 'React'],
			},
			{
				title: 'IT asset management system',
				kind: 'BEL Corporation',
				description:
					'Full stack system built from scratch for IT equipment inventory: database schema, internal APIs, and a web interface that replaced a manual process.',
				tags: ['Django', 'React', 'REST'],
			},
		],
	},
	education: {
		title: 'Education',
		degree: 'Associate Degree in Computer Science (TSU)',
		school: 'IUJO — Instituto Universitario Jesús Obrero',
		date: 'January 2023',
		note: 'Coursework in software development, databases, operating systems, and networking.',
	},
	contact: {
		title: 'Contact',
		text: 'Looking for someone for backend, cloud, or DevOps work? Send me a message.',
		emailLabel: 'Send an email',
	},
	footer: 'Built with Astro.',
};
