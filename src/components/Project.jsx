import { useRef, useState } from 'react';
import { FaGithub, FaFolderOpen, FaReact, FaGoogle } from 'react-icons/fa';
import { FiArrowLeft, FiArrowRight, FiArrowUpRight, FiDatabase, FiGrid, FiList, FiMaximize2, FiX } from 'react-icons/fi';
import { SiVite, SiJavascript, SiCss3, SiBootstrap, SiReactrouter, SiOpenai, SiTailwindcss, SiFirebase, SiAxios, SiTypescript, SiNextdotjs, SiSupabase, SiVercel, SiHtml5, SiNodedotjs, SiPostgresql } from 'react-icons/si';
import "../assets/css/Project.css";
import portfolioThumbnail from '../assets/img/portfolio_thumbnail.png';
import adMorphThumbnail from '../assets/img/AdMorph.jpg';
import silentThumbnail from '../assets/img/silent_thumbnail.png';
import studyGridThumbnail from '../assets/img/study_grid.png';

const projectData = [
    {
        id: 0,
        title: "StudyGrid",
        type: "Study planner",
        accent: "#ffda54",
        alt: "StudyGrid's illustrated desktop with GATE, JEE, NEET and custom study trackers",
        description: "Plan study sessions, manage tasks and track exam prep in a spreadsheet-style dashboard. Start with GATE, JEE or NEET, or build a custom tracker.",
        github_url: "https://github.com/SomenKarmakar24/study-grid",
        live_url: "https://studygrid.somenkarmaka.me",
        image: studyGridThumbnail,
        tech: [
            { name: "HTML5", icon: <SiHtml5 />, color: '#E34F26' },
            { name: "CSS3", icon: <SiCss3 />, color: '#4da8ee' },
            { name: "JavaScript", icon: <SiJavascript />, color: '#F7DF1E' },
            { name: "Node.js", icon: <SiNodedotjs />, color: '#339933' },
            { name: "Neon", icon: <FiDatabase />, color: '#00E599' },
            { name: "PostgreSQL", icon: <SiPostgresql />, color: '#74a9d6' },
            { name: "Google OAuth", icon: <FaGoogle />, color: '#4285F4' },
            { name: "Vercel", icon: <SiVercel />, color: '#ffffff' },
        ]
    },
    {
        id: 1,
        title: "Silent Co-working Rooms",
        type: "Productivity",
        accent: "#c6a4ff",
        alt: "Silent homepage with the headline “Focus better, together.” above blue and pink waves",
        description: "Join a virtual room and focus together with a shared Pomodoro timer. See who's working in real time and chat during breaks.",
        github_url: "https://github.com/SomenKarmakar24/silent-coworking-rooms",
        live_url: "https://silent.somenkarmaka.me/",
        image: silentThumbnail,
        tech: [
            { name: "React", icon: <FaReact />, color: '#61DAFB' },
            { name: "Next.js", icon: <SiNextdotjs />, color: '#ffffff' },
            { name: "TypeScript", icon: <SiTypescript />, color: '#3178C6' },
            { name: "Tailwind CSS", icon: <SiTailwindcss />, color: '#06B6D4' },
            { name: "Supabase", icon: <SiSupabase />, color: '#3FCF8E' },
            { name: "Vercel", icon: <SiVercel />, color: '#ffffff' },
        ]
    },
    {
        id: 2,
        title: "AdMorph",
        type: "AI ad generator",
        accent: "#ff9f67",
        alt: "AdMorph's ad generator landing page with an orange call to action",
        description: "Turn product details and a target audience into customizable ad copy using the OpenAI API.",
        github_url: "https://github.com/SomenKarmakar24/AdMorph",
        live_url: null,
        image: adMorphThumbnail,
        tech: [
            { name: "Next.js 13+", icon: <SiNextdotjs />, color: '#ffffff' },
            { name: "React + TypeScript", icon: <SiTypescript />, color: '#3178C6' },
            { name: "Tailwind CSS", icon: <SiTailwindcss />, color: '#06B6D4' },
            { name: "Firebase", icon: <SiFirebase />, color: '#FFCA28' },
            { name: "OpenAI API", icon: <SiOpenai />, color: '#00A67E' },
            { name: "Axios", icon: <SiAxios />, color: '#a68aff' },
        ]
    },
    {
        id: 3,
        title: "Developer Portfolio",
        type: "Personal website",
        accent: "var(--matrix-neon)",
        alt: "Portfolio homepage with green terminal text and a black-and-white portrait",
        description: "Explore my projects, skills and GitHub activity in a terminal-inspired interface with Matrix rain and a code-based loading animation.",
        github_url: "https://github.com/SomenKarmakar24/portfolio",
        live_url: "https://somenkarmaka.me",
        image: portfolioThumbnail,
        tech: [
            { name: "React.js", icon: <FaReact />, color: '#61DAFB' },
            { name: "Vite", icon: <SiVite />, color: '#646CFF' },
            { name: "JavaScript", icon: <SiJavascript />, color: '#F7DF1E' },
            { name: "CSS3", icon: <SiCss3 />, color: '#4da8ee' },
            { name: "Bootstrap", icon: <SiBootstrap />, color: '#b48aff' },
            { name: "React Router", icon: <SiReactrouter />, color: '#CA4245' },
        ]
    },
];

function ProjectLinks({ project }) {
    return (
        <div className="project-links">
            {project.live_url ? (
                <a href={project.live_url} target="_blank" rel="noreferrer"
                    aria-label={`Live site for ${project.title}`}>
                    Live site <FiArrowUpRight aria-hidden="true" />
                </a>
            ) : (
                <button type="button" disabled>Not live yet</button>
            )}
            <a href={project.github_url} target="_blank" rel="noreferrer"
                aria-label={`GitHub repository for ${project.title}`}>
                <FaGithub aria-hidden="true" /> GitHub
            </a>
        </div>
    );
}

const number = value => String(value).padStart(2, '0');

export default function Project() {
    const [layout, setLayout] = useState('grid');
    const [preview, setPreview] = useState(null);
    const dialog = useRef(null);
    const current = projectData[preview];

    function step(direction) {
        setPreview(index => (index + direction + projectData.length) % projectData.length);
    }

    return (
        <section className="projects" id="PROJECTS" aria-labelledby="projects-title">
            <header className="projects-heading">
                <h2 className="p-title" id="projects-title">
                    <FaFolderOpen aria-hidden="true" /> PROJECTS
                    <span>[{number(projectData.length)}]</span>
                </h2>
                <div className="projects-layout" role="group" aria-label="Project layout">
                    <button type="button" aria-pressed={layout === 'grid'} aria-label="Grid view"
                        onClick={() => setLayout('grid')}>
                        <FiGrid aria-hidden="true" /><span>Grid</span>
                    </button>
                    <button type="button" aria-pressed={layout === 'list'} aria-label="List view"
                        onClick={() => setLayout('list')}>
                        <FiList aria-hidden="true" /><span>List</span>
                    </button>
                </div>
            </header>

            <div className={`projects-${layout}`}>
                {projectData.map((project, index) => (
                    <article className="project" key={project.id} style={{ '--accent': project.accent }}>
                        <button className="project-shot" type="button"
                            aria-label={`Enlarge ${project.title} screenshot`} aria-haspopup="dialog"
                            onClick={() => {
                                setPreview(index);
                                dialog.current.showModal();
                            }}>
                            <img src={project.image} alt={project.alt} loading="lazy" />
                            <FiMaximize2 aria-hidden="true" />
                        </button>
                        <div className="project-copy">
                            <div className="project-type">
                                <span>{number(index + 1)}</span> {project.type}
                            </div>
                            <h3>{project.title}</h3>
                            {layout === 'grid' && (
                                <>
                                    <p>{project.description}</p>
                                    <ul aria-label="Technologies">
                                        {project.tech.map(tech => (
                                            <li key={tech.name} style={{ '--tech': tech.color }}>
                                                {tech.icon} {tech.name}
                                            </li>
                                        ))}
                                    </ul>
                                </>
                            )}
                        </div>
                        <ProjectLinks project={project} />
                    </article>
                ))}
            </div>

            <dialog ref={dialog} className="project-preview" aria-label="Project screenshots"
                onClose={() => setPreview(null)}
                onClick={event => {
                    if (event.target === dialog.current) dialog.current.close();
                }}
                onKeyDown={event => {
                    if (event.key === 'ArrowLeft') step(-1);
                    if (event.key === 'ArrowRight') step(1);
                }}>
                <header>
                    <strong aria-live="polite">{current?.title}</strong>
                    <button type="button" aria-label="Close preview" onClick={() => dialog.current.close()}>
                        <FiX />
                    </button>
                </header>
                {current && (
                    <>
                        <img src={current.image} alt={current.alt} />
                        <footer>
                            <div className="project-pager">
                                <button type="button" aria-label="Previous project" onClick={() => step(-1)}>
                                    <FiArrowLeft />
                                </button>
                                {number(preview + 1)} / {number(projectData.length)}
                                <button type="button" aria-label="Next project" onClick={() => step(1)}>
                                    <FiArrowRight />
                                </button>
                            </div>
                            <ProjectLinks project={current} />
                        </footer>
                    </>
                )}
            </dialog>
        </section>
    );
}
