import { useState } from 'react';
import { LiaLaptopCodeSolid } from 'react-icons/lia';
import { Reveal, SlideUp, useReveal } from '@animations';
import { M3Shape } from '@components';
import { SKILL_CATEGORIES, type SkillCategory, SKILLS_GRID } from './data';
import classes from './skills.module.scss';

export function TechnicalExpertise() {
    const [activeCategory, setActiveCategory] = useState<SkillCategory>('all');
    const [stageRef, isStageRevealed] = useReveal<HTMLDivElement>({ threshold: 0.08 });

    return (
        <section id="skills" className={classes.skills}>
            <div className={`section__container ${classes.skills__container}`}>
                <SlideUp distance="2rem">
                    <header className="section__header-centered">
                        <p className="section__eyebrow">
                            <LiaLaptopCodeSolid aria-hidden="true" />
                            <span>Skills</span>
                        </p>
                        <h2>Technical Expertise</h2>
                    </header>
                </SlideUp>

                <SlideUp distance="1.6rem" delay={80}>
                    <div className={classes.skills__filters} role="group" aria-label="Filter skills by category">
                        {SKILL_CATEGORIES.map(category => (
                            <button
                                key={category.id}
                                type="button"
                                className={classes.skills__filter_btn}
                                aria-pressed={activeCategory === category.id}
                                onClick={() => setActiveCategory(category.id)}
                            >
                                {category.label}
                            </button>
                        ))}
                    </div>
                </SlideUp>

                <div ref={stageRef} className={classes.skills__stage}>
                    <Reveal variant="fade" duration={700} revealed={isStageRevealed} className={`section__watermark ${classes.skills__watermark}`} aria-hidden="true">
                        SKILLS
                    </Reveal>
                    <M3Shape variant="arch" className={`${classes.skills__deco} ${classes.skills__deco_left}`} reveal revealed={isStageRevealed} delay={120} />
                    <M3Shape
                        variant="scallop"
                        className={`${classes.skills__deco} ${classes.skills__deco_right}`}
                        spin
                        reveal
                        revealed={isStageRevealed}
                        delay={200}
                        easterEgg={`${SKILLS_GRID.length} skill tiles up there, and I still double-check CSS grid syntax on MDN.`}
                    />

                    <ul className={classes.skills__grid}>
                        {SKILLS_GRID.map((skill, index) => {
                            const isDimmed = activeCategory !== 'all' && skill.category !== activeCategory;
                            return (
                                <Reveal
                                    key={skill.id}
                                    as="li"
                                    variant="scale"
                                    scaleFrom={0.86}
                                    distance="1.4rem"
                                    duration={480}
                                    delay={index * 28}
                                    revealed={isStageRevealed}
                                    className={classes.skills__grid_item}
                                >
                                    <div className={classes.skills__tile} data-dimmed={isDimmed}>
                                        <span className={classes.skills__icon} aria-hidden="true">
                                            {skill.icon}
                                        </span>
                                        <span className={classes.skills__tile_label}>{skill.title}</span>
                                    </div>
                                </Reveal>
                            );
                        })}
                    </ul>
                </div>
            </div>
        </section>
    );
}
