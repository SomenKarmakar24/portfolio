import { useRef, useState } from 'react';
import { FiArrowUpRight, FiChevronDown, FiFileText, FiFolder, FiMaximize2, FiMinimize2 } from 'react-icons/fi';
import { SiReact, SiHtml5, SiJavascript, SiPython, SiOpenai, SiPostgresql, SiGithub, SiC, SiCplusplus } from 'react-icons/si';
import { VscVscode, VscCommentDiscussion } from 'react-icons/vsc';
import '../assets/css/Skills.css';

const skillCategories = [
    { label: 'Frontend', skills: [
        { icon: <SiReact color="#61dafb" />, name: 'React.js', level: 85 },
        { icon: <SiHtml5 color="#ff6534" />, name: 'HTML & CSS', level: 90 },
        { icon: <SiJavascript color="#f7df1e" />, name: 'JavaScript', level: 80 },
    ] },
    { label: 'Backend', skills: [
        { icon: <SiPython color="#ffd343" />, name: 'Python', level: 80, alsoIn: ['Languages'] },
        { icon: <SiOpenai color="#27d6ad" />, name: 'OpenAI Agent SDK', level: 50 },
        { icon: <SiPostgresql color="#74a9d6" />, name: 'PostgreSQL', level: 70 },
    ] },
    { label: 'Tools', skills: [
        { icon: <SiGithub color="#f0f6fc" />, name: 'Git & GitHub', level: 85 },
        { icon: <VscVscode color="#23a9f2" />, name: 'VS Code', level: 90 },
        { icon: <VscCommentDiscussion color="#c69aff" />, name: 'AI Chat Tools', level: 95 },
    ] },
    { label: 'Languages', skills: [
        { icon: <SiC color="#a8b9cc" />, name: 'C', level: 90 },
        { icon: <SiCplusplus color="#579cff" />, name: 'C++', level: 90 },
    ] },
];
const allSkills = skillCategories.flatMap(({ label, skills }) =>
    skills.map(skill => ({ ...skill, categories: [label, ...(skill.alsoIn ?? [])] }))
);
const folders = ['All skills', ...skillCategories.map(group => group.label)];

export default function Skills() {
    const [folder, setFolder] = useState(folders[0]);
    const [selected, setSelected] = useState(null);
    const [expanded, setExpanded] = useState(false);
    const dialog = useRef(null);
    const showAll = folder === folders[0];
    const visible = showAll ? allSkills : allSkills.filter(skill => skill.categories.includes(folder));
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
                <div className="mx-grid">
                    {visible.map(({ name, icon, categories, level }) => (
                        <button key={name} aria-pressed={selected === name}
                            aria-label={name + ', ' + categories.join(', ') + ', show proficiency'}
                            onClick={() => setSelected(selected === name ? null : name)}>
                            {icon}
                            <span>{name}<small>{selected === name ? level + '% proficiency' : showAll ? categories.join(' / ') : folder}</small></span>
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
