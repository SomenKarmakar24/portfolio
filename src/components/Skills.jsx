import { useRef, useState } from 'react';
import { FiArrowUpRight, FiChevronDown, FiFileText, FiFolder, FiMaximize2, FiMinimize2 } from 'react-icons/fi';
import { SiReact, SiHtml5, SiJavascript, SiPython, SiOpenai, SiPostgresql, SiGithub } from 'react-icons/si';
import { VscVscode, VscCommentDiscussion } from 'react-icons/vsc';
import '../assets/css/Skills.css';

const skillCategories = [
    { label: 'Frontend', skills: [
        { icon: <SiReact />, name: 'React.js', level: 85 },
        { icon: <SiHtml5 />, name: 'HTML & CSS', level: 90 },
        { icon: <SiJavascript />, name: 'JavaScript', level: 80 },
    ] },
    { label: 'Backend', skills: [
        { icon: <SiPython />, name: 'Python', level: 80 },
        { icon: <SiOpenai />, name: 'OpenAI Agent SDK', level: 50 },
        { icon: <SiPostgresql />, name: 'PostgreSQL', level: 70 },
    ] },
    { label: 'Tools', skills: [
        { icon: <SiGithub />, name: 'Git & GitHub', level: 85 },
        { icon: <VscVscode />, name: 'VS Code', level: 90 },
        { icon: <VscCommentDiscussion />, name: 'AI Chat Tools', level: 95 },
    ] },
];
const allSkills = skillCategories.flatMap(({ label, skills }) =>
    skills.map(skill => ({ ...skill, category: label }))
);
const folders = ['All skills', ...skillCategories.map(group => group.label)];

export default function Skills() {
    const [folder, setFolder] = useState(folders[0]);
    const [selected, setSelected] = useState(null);
    const [expanded, setExpanded] = useState(false);
    const dialog = useRef(null);
    const showAll = folder === folders[0];
    const visible = showAll ? allSkills : allSkills.filter(skill => skill.category === folder);
    const path = showAll ? './skills' : './skills/' + folder.toLowerCase();

    const explorer = (
        <div className="mx-window">
            <div className="mx-bar">
                <span className="mx-lights" aria-hidden="true" />
                somen@portfolio:~{path.slice(1)}
                <button aria-label={expanded ? 'Restore skills window' : 'Expand skills window'}
                    onClick={() => {
                        if (expanded) dialog.current.close();
                        else {
                            dialog.current.showModal();
                            setExpanded(true);
                        }
                    }}>
                    {expanded ? <FiMinimize2 /> : <FiMaximize2 />}
                </button>
            </div>
            <div className="mx-body">
                <div className="mx-tree" role="group" aria-label="Filter skills">
                    <strong><FiChevronDown /><FiFolder />skills</strong>
                    {folders.map(label => (
                        <button key={label} aria-pressed={folder === label}
                            onClick={() => {
                                setFolder(label);
                                setSelected(null);
                            }}>
                            {label === folders[0] ? <FiFileText /> : <FiFolder />}
                            {label}
                        </button>
                    ))}
                </div>
                <div className="mx-grid" data-all={showAll}>
                    {visible.map(({ name, icon, category, level }) => (
                        <button key={name} aria-pressed={selected === name}
                            aria-label={name + ', ' + category + ', show proficiency'}
                            onClick={() => setSelected(selected === name ? null : name)}>
                            {icon}
                            <span>{name}<small>{selected === name ? level + '% proficiency' : category}</small></span>
                            <FiArrowUpRight className="mx-arrow" />
                        </button>
                    ))}
                </div>
            </div>
            <div className="mx-prompt">
                <span><b>$</b> ls {path}</span>
                <small aria-live="polite">{visible.length} skills &nbsp;/&nbsp; {showAll ? skillCategories.length + ' categories' : '1 category'}</small>
            </div>
        </div>
    );

    return (
        <section className="mx" id="SKILLS" aria-labelledby="skills-title">
            <div className="mx-heading">
                <h2 id="skills-title"><span aria-hidden="true">&gt;_</span> SKILLS:</h2>
                <span>● SYSTEM ONLINE</span>
            </div>
            {explorer}
            <dialog ref={dialog} aria-label="Skills explorer" onClose={() => setExpanded(false)}>
                {expanded && explorer}
            </dialog>
        </section>
    );
}
