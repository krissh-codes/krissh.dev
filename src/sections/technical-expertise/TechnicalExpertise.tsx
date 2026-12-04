import { useState } from 'react';
import { LiaLaptopCodeSolid } from 'react-icons/lia';
import { SlideUp } from '@animations';
import { M3Shape } from '@components';
import { SKILL_CATEGORIES, SKILLS_GRID, type SkillCategory } from './data';
import classes from './skills.module.scss';

export function TechnicalExpertise() {
    const [activeCategory, setActiveCategory] = useState<SkillCategory>('all');

    return (
        <section id="skills" className={classes.skills}>
            <div className={`section__container ${classes.skills__container}`}>
                <header className="section__header-centered">
                    <p className="section__eyebrow">
                        <LiaLaptopCodeSolid aria-hidden="true" />
                        <span>Skills</span>
                    </p>
                    <h2>Technical Expertise</h2>
                </header>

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

                <SlideUp triggerOnce>
                    <div className={classes.skills__stage}>
                        <div className={`section__watermark ${classes.skills__watermark}`} aria-hidden="true">
                            SKILLS
                        </div>
                        <M3Shape variant="arch" className={`${classes.skills__deco} ${classes.skills__deco_left}`} />
                        <M3Shape variant="scallop" className={`${classes.skills__deco} ${classes.skills__deco_right}`} spin />

                        <ul className={classes.skills__grid}>
                            {SKILLS_GRID.map(skill => {
                                const isDimmed = activeCategory !== 'all' && skill.category !== activeCategory;
                                return (
                                    <li key={skill.id} className={classes.skills__grid_item}>
                                        <div className={classes.skills__tile} data-dimmed={isDimmed}>
                                            <span className={classes.skills__icon} aria-hidden="true">
                                                {skill.icon}
                                            </span>
                                            <span className={classes.skills__tile_label}>{skill.title}</span>
                                        </div>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                </SlideUp>
            </div>
        </section>
    );
}
