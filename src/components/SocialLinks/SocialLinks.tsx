import { Reveal, useReveal } from '@animations';
import { RiTwitterXFill } from 'react-icons/ri';
import { TbBrandGithub, TbBrandInstagram, TbBrandLinkedin } from 'react-icons/tb';
import { HyperLink, WithTooltip } from '@components';
import classes from './social-links.module.scss';

const SOCIAL_LINKS = [
    {
        label: 'GitHub',
        url: '/github',
        icon: <TbBrandGithub />
    },
    {
        label: 'LinkedIn',
        url: '/linkedin',
        icon: <TbBrandLinkedin />
    },
    {
        label: 'Twitter',
        url: '/x',
        icon: <RiTwitterXFill />
    },
    {
        label: 'Instagram',
        url: '/instagram',
        icon: <TbBrandInstagram />
    }
];

interface SocialLinksProps {
    revealed?: boolean;
    baseDelay?: number;
}

export function SocialLinks({ revealed, baseDelay = 0 }: SocialLinksProps) {
    const [ref, observedRevealed] = useReveal<HTMLDivElement>({
        immediate: revealed !== undefined
    });
    const isRevealed = revealed ?? observedRevealed;

    return (
        <div ref={revealed === undefined ? ref : undefined} className={classes.socials}>
            {SOCIAL_LINKS.map((link, index) => (
                <Reveal
                    key={link.label}
                    variant="scale"
                    scaleFrom={0.85}
                    distance="1.2rem"
                    duration={480}
                    delay={baseDelay + index * 55}
                    revealed={isRevealed}
                >
                    <HyperLink to={link.url} noUnderLine className={classes.socials__link} label={link.label} target="_blank">
                        <WithTooltip tooltipText={link.label}>{link.icon}</WithTooltip>
                    </HyperLink>
                </Reveal>
            ))}
        </div>
    );
}
