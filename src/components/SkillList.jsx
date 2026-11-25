import { stack, certificates } from '../data'
import { PiCertificateFill } from 'react-icons/pi'

const SkillList = ({ hoveredSkills = [] }) => {
    return (
        <div className="w-full">
            <h2 className="text-5xl pb-7">Skills</h2>
            <ul className="flex gap-7 flex-wrap">
                {stack.map((el, key) => (
                    <li key={key}>
                        <h3 className="text-xl text-slate-400 pb-3">
                            {el.title}
                        </h3>
                        <ul className="flex flex-wrap gap-3 ">
                            {el.group.map((skill, key) => {
                                const isHighlighted = hoveredSkills.includes(
                                    skill.key
                                )
                                return (
                                    <li key={key}>
                                        <a
                                            className="shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_25px_rgba(255,255,255,0.35)] flex items-center gap-5 border-2 border-white rounded-full py-3 px-5 w-fit hover:scale-105 cursor-pointer transition-all duration-150 group"
                                            style={{
                                                opacity:
                                                    hoveredSkills.length ===
                                                        0 || isHighlighted
                                                        ? '1'
                                                        : '0.1',
                                            }}
                                            href={skill.link}
                                            target="_blank"
                                        >
                                            {skill.icon}
                                            {skill.title}
                                        </a>
                                    </li>
                                )
                            })}
                        </ul>
                    </li>
                ))}
                <li className="w-full">
                    <h3 className="text-xl text-slate-400 pb-3 flex items-center gap-2">
                        <PiCertificateFill /> Certificates
                    </h3>
                    <ul className="grid md:grid-cols-2 gap-3 ">
                        {certificates.map((cert, key) => {
                            return (
                                <li key={key}>
                                    <a
                                        className="shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_25px_rgba(255,255,255,0.35)] flex gap-5 border-2 border-white rounded-3xl py-3 px-5 w-full hover:scale-105 transition-all duration-150 group !ring-white !ring-offset-primary-900"
                                        href={cert.link}
                                        target="_blank"
                                    >
                                        <span className="pt-1.5">
                                            {cert.logo.icon}
                                        </span>
                                        <div>
                                            <p className="text-xl">
                                                {cert.title}
                                            </p>
                                            <p className="text-slate-400">
                                                {`${cert.org} - ${cert.year}`}
                                            </p>
                                        </div>
                                    </a>
                                </li>
                            )
                        })}
                    </ul>
                </li>
            </ul>
        </div>
    )
}

export default SkillList
