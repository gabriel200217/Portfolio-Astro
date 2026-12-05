import type { Content } from './types';

export const es: Content = {
	meta: {
		title: 'Gabriel Chacon — Backend & DevOps Engineer',
		description:
			'Backend & DevOps Engineer con más de 3 años diseñando, desplegando y operando servicios en AWS y GCP con Python/Django, Node.js/TypeScript, PostgreSQL, Docker y CI/CD.',
	},
	nav: {
		about: 'Sobre mí',
		experience: 'Experiencia',
		skills: 'Skills',
		projects: 'Proyectos',
		contact: 'Contacto',
		switchLabel: 'EN',
		switchAria: 'Ver en inglés',
	},
	hero: {
		greeting: 'Hola, soy',
		role: 'Backend & DevOps Engineer',
		tagline:
			'Diseño, despliego y opero servicios backend en AWS y GCP: APIs con Python/Django y Node.js/TypeScript, PostgreSQL, Elasticsearch, Docker y CI/CD.',
		location: 'Lara, Venezuela · Remoto (UTC-4)',
		contactCta: 'Contactar',
		cvCta: 'Descargar CV',
		cvFile: 'cv/CV_Gabriel_Chacon_Backend_DevOps_ES.pdf',
		photoAlt: 'Foto de Gabriel Chacon',
		facts: [
			{ value: '3+ años', label: 'con servicios en producción' },
			{ value: 'AWS · GCP', label: 'infraestructura cloud' },
			{ value: 'ES · EN', label: 'español nativo, inglés profesional' },
		],
	},
	about: {
		title: 'Sobre mí',
		paragraphs: [
			'Soy Backend & DevOps Engineer con más de 3 años de experiencia diseñando, desarrollando y desplegando servicios escalables en la nube (AWS/GCP). Construyo APIs REST con Node.js/TypeScript y Python/Django, administro PostgreSQL y Elasticsearch, y gestiono infraestructura contenerizada con Docker y pipelines de CI/CD.',
			'Me oriento a la observabilidad, la fiabilidad y la seguridad en producción: llevo los cambios con pruebas automatizadas, valido el resultado con logs y métricas, y diagnostico y resuelvo incidentes. También administro servidores Linux, con backups y snapshots cuya restauración pruebo.',
			'Trabajo en remoto con equipos ágiles de EE.UU. y LATAM, en huso horario UTC-4, con solapamiento completo con el horario laboral del Este de EE.UU. Colaboro a diario con equipos de producto e IA para llevar funcionalidades a producción de extremo a extremo.',
		],
	},
	experience: {
		title: 'Experiencia',
		jobs: [
			{
				role: 'Software Engineer (Backend & DevOps)',
				company: 'CORE Communications',
				place: 'Remoto · EE.UU.',
				period: 'Jul 2023 — Presente',
				bullets: [
					'Diseño y mantengo servicios backend escalables y APIs RESTful con Python (Django) y Node.js/TypeScript sobre AWS y GCP, que soportan plataformas críticas de interpretación médica para clínicas de EE.UU.',
					'Contenerizo servicios con Docker y automatizo los despliegues con CI/CD (Bitbucket Pipelines), pruebas automatizadas, estrategias de branching e infraestructura como código.',
					'Monitoreo servicios críticos, logs y métricas en Elasticsearch para diagnosticar y resolver incidentes de forma proactiva.',
					'Administro bases de datos PostgreSQL en la nube, optimizando consultas y tiempos de respuesta, y servidores Linux con rutinas de backups y snapshots en AWS y GCP.',
					'Colaboro con los equipos de producto e ingeniería de IA para llevar features a producción de extremo a extremo.',
				],
				tags: ['Django', 'Node.js', 'TypeScript', 'AWS', 'GCP', 'PostgreSQL', 'Elasticsearch', 'Docker', 'CI/CD'],
			},
			{
				role: 'Desarrollador Odoo',
				company: 'NorthSouthAI',
				place: 'Remoto',
				period: 'Dic 2023 — Presente',
				bullets: [
					'Desarrollo módulos backend y lógica de datos en Odoo (ERP, Python/PostgreSQL), enfocados en modelado de datos y automatización de procesos contables.',
					'Implemento flujos de datos automatizados entre módulos (patrón ETL), reduciendo trabajo manual y errores de conciliación.',
					'Trabajo directamente con equipos de negocio y finanzas (DDD) para convertir requerimientos operativos en soluciones técnicas, e implemento APIs internas con manejo seguro de datos.',
				],
				tags: ['Odoo', 'Python', 'PostgreSQL', 'ETL', 'DDD'],
			},
			{
				role: 'Desarrollador Frontend',
				company: 'Marcelo Design',
				place: 'Remoto',
				period: 'Feb 2023 — May 2023',
				bullets: [
					'Desarrollé aplicaciones web de alto tráfico (ej. Polyphia) en React.js a partir de diseños UI/UX, enfocadas en rendimiento y accesibilidad (WCAG).',
				],
				tags: ['React', 'JavaScript', 'WCAG'],
			},
			{
				role: 'Desarrollador Full Stack (Pasante)',
				company: 'BEL Corporation',
				place: 'Lara, Venezuela',
				period: 'Sep 2022 — Dic 2022',
				bullets: [
					'Construí desde cero una aplicación interna de gestión de activos IT (Django + React), diseñando el esquema de base de datos y las APIs internas para reemplazar procesos manuales.',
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
				items: ['Python (Django)', 'Node.js / TypeScript', 'APIs RESTful', 'Microservicios', 'Integración de sistemas', 'Odoo (ERP)'],
			},
			{
				title: 'Cloud',
				items: ['AWS (RDS, S3)', 'Google Cloud (GCP)', 'Infraestructura como código', 'Backups y snapshots'],
			},
			{
				title: 'DevOps',
				items: ['Docker', 'CI/CD (Bitbucket Pipelines)', 'Git (GitHub, Bitbucket)', 'Pruebas automatizadas', 'Observabilidad y monitoreo'],
			},
			{
				title: 'Datos y búsqueda',
				items: ['PostgreSQL', 'Elasticsearch', 'ETL', 'Modelado de datos', 'Supabase'],
			},
			{
				title: 'Infraestructura e identidad',
				items: ['Linux (RHEL, Ubuntu)', 'Windows Server', 'Hyper-V', 'Active Directory', 'Microsoft Entra ID', 'Veeam · Commvault'],
			},
			{
				title: 'IA y automatización',
				items: ['LLMs y prompt engineering', 'Agentes de IA · RAG', 'LangChain', 'Make · Zapier', 'PowerShell', 'Jira'],
			},
			{
				title: 'Frontend',
				items: ['React.js', 'Next.js', 'Vite', 'JavaScript (ES6+)', 'HTML5 · CSS3'],
			},
		],
	},
	projects: {
		title: 'Proyectos',
		items: [
			{
				title: 'Laboratorio de infraestructura Windows y Linux',
				kind: 'Proyecto personal',
				description:
					'Windows Server sobre Hyper-V con máquinas virtuales Windows y Linux. Dominio Active Directory con usuarios, grupos, GPO, DNS y DHCP; identidades en Microsoft Entra ID; backup y recuperación con Veeam y Commvault, y alta disponibilidad con Failover Cluster.',
				tags: ['Hyper-V', 'Active Directory', 'Entra ID', 'Veeam', 'PowerShell'],
			},
			{
				title: 'Agentes de IA y automatización de flujos',
				kind: 'Proyectos aplicados',
				description:
					'Agentes de IA y flujos con OpenAI, Claude, Gemini y LangChain, conectados con Jira, Odoo y APIs REST mediante Python, Make y Zapier, para gestión de solicitudes y recuperación de conocimiento (RAG) con intervención humana.',
				tags: ['LangChain', 'OpenAI', 'Python', 'Make', 'Zapier'],
			},
			{
				title: 'Aplicaciones web con Supabase',
				kind: 'Proyectos personales',
				description:
					'Aplicaciones web propias con Supabase (PostgreSQL gestionado) como backend y base de datos.',
				tags: ['Supabase', 'PostgreSQL', 'React'],
			},
			{
				title: 'Sistema de gestión de activos IT',
				kind: 'BEL Corporation',
				description:
					'Sistema full stack construido desde cero para el inventario de equipos informáticos: esquema de base de datos, APIs internas e interfaz web que reemplazaron un proceso manual.',
				tags: ['Django', 'React', 'REST'],
			},
		],
	},
	education: {
		title: 'Educación',
		degree: 'Técnico Superior Universitario (TSU) en Informática',
		school: 'IUJO — Instituto Universitario Jesús Obrero',
		date: 'Enero 2023',
		note: 'Formación en desarrollo de software, bases de datos, sistemas operativos y redes.',
	},
	contact: {
		title: 'Contacto',
		text: '¿Buscas a alguien para backend, cloud o DevOps? Escríbeme y conversamos.',
		emailLabel: 'Enviar un correo',
	},
	footer: 'Hecho con Astro.',
};
