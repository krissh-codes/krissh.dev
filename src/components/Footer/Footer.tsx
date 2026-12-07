import { IoCodeSlashSharp } from 'react-icons/io5';
import { MdOutlineDesignServices } from 'react-icons/md';
import { TbBrandReact } from 'react-icons/tb';
import { TiHeartOutline } from 'react-icons/ti';
import { Reveal, SlideUp } from '@animations';
import { M3Shape, SocialLinks } from '@components';
import classes from './footer.module.scss';

const footerLinks = [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Experience', href: '#experience' },
    { label: 'Projects', href: '#projects' },
    { label: 'Statistics', href: '#statistics' },
    { label: 'Contact', href: '#contact' }
];

export function Footer() {
    return (
        <footer className={classes.footer}>
            <div className={`band__wave ${classes.footer__band}`}>
                <Reveal variant="fade" duration={700} className={`section__watermark section__watermark--on-band ${classes.footer__watermark}`} aria-hidden="true">
                    KRISSH
                </Reveal>

                <M3Shape variant="oval" className={`${classes.footer__deco} ${classes.footer__deco_left}`} reveal delay={100} />
                <M3Shape
                    variant="clover"
                    className={`${classes.footer__deco} ${classes.footer__deco_right}`}
                    spin
                    reveal
                    delay={180}
                    easterEgg="Scrolled all the way down and clicked the footer shape. Respect."
                />

                <div className={`section__container ${classes.footer__content}`}>
                    <SlideUp distance="1.8rem">
                        <p className={classes.footer__credits}>
                            <span className={classes.footer__icons} aria-hidden="true">
                                <MdOutlineDesignServices />
                                <span>&amp;</span>
                                <IoCodeSlashSharp />
                                <span>with</span>
                                <TiHeartOutline />
                                <span>&amp;</span>
                                <TbBrandReact />
                            </span>
                            <span>
                                by <strong>Krissh</strong>
                            </span>
                        </p>
                    </SlideUp>

                    <SocialLinks baseDelay={80} />
                </div>
            </div>

            <div className={classes.footer__bottom}>
                <SlideUp distance="1.2rem" delay={100} className={`section__container ${classes.footer__bottom_inner}`}>
                    <nav aria-label="Footer">
                        <ul className={classes.footer__nav}>
                            {footerLinks.map(link => (
                                <li key={link.label} className={classes.footer__nav_item}>
                                    <a href={link.href} className={classes.footer__nav_link}>
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <p className={classes.footer__copy}>&copy; {new Date().getFullYear()} Krishna Moorthy</p>
                </SlideUp>
            </div>
        </footer>
    );
}
