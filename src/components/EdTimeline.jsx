import React, { useEffect, useRef, useState } from 'react'
import { educationAndExperience } from '../data'

const MONTHS = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'Novebmer',
    'December',
]

const numToDate = (n) => `${MONTHS[parseInt(n / 100) - 1]} 20${n % 100}`

const EdTimelineItem = ({
    title,
    from,
    to,
    skills = [],
    onSkillsHover,
    onSkillsLeave,
    dimmed,
}) => {
    return (
        <li
            className="relative pb-2 cursor-default transition-opacity duration-150 max-lg:pointer-events-none"
            style={{ opacity: dimmed ? 0.1 : 1 }}
            onMouseEnter={() => onSkillsHover(skills)}
            onMouseLeave={onSkillsLeave}
        >
            <div className="flex gap-3">
                <div className="flex flex-col items-center">
                    <p className="text-5xl leading-[0.5] select-none">●</p>
                    <div className="bg-white w-1 h-full rounded-b-full"></div>
                </div>
                <div className="pb-9">
                    <h3 className="text-3xl pb-1.5">{title}</h3>
                    <time className="text-sm text-slate-400">
                        {numToDate(from)} -{' '}
                        {to === 0 ? 'Currently' : numToDate(to)}
                    </time>
                </div>
            </div>
        </li>
    )
}

const EdTimeline = ({ onSkillsHover, onSkillsLeave }) => {
    const [hoveredIndex, setHoveredIndex] = useState(null)
    const count = educationAndExperience.length
    const [isOpen, setIsOpen] = useState(false)
    const buttonRef = useRef()

    useEffect(() => {
        if (!isOpen) return
        const { bottom } = buttonRef.current.getBoundingClientRect()
        if (bottom > window.innerHeight) {
            buttonRef.current.scrollIntoView(false)
        }
    }, [isOpen])

    return (
        <div className="w-full h-full">
            <h2 className="text-5xl pb-7">Education and Experience</h2>
            <ul className="flex flex-col-reverse">
                {educationAndExperience
                    .slice(isOpen ? 0 : count - 3, count)
                    .map((ed, key) => (
                        <EdTimelineItem
                            key={key}
                            {...ed}
                            dimmed={
                                hoveredIndex !== null && hoveredIndex !== key
                            }
                            onSkillsHover={(skills) => {
                                setHoveredIndex(key)
                                onSkillsHover(skills)
                            }}
                            onSkillsLeave={() => {
                                setHoveredIndex(null)
                                onSkillsLeave()
                            }}
                        />
                    ))}
            </ul>
            <button
                className="ml-3 mt-2 text-xl"
                onClick={() => setIsOpen((prev) => !prev)}
                ref={buttonRef}
            >
                {isOpen ? 'Show less' : `Show more (${count - 3})`}
            </button>
        </div>
    )
}

export default EdTimeline
