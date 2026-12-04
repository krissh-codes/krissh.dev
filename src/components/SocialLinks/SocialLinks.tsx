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

export function SocialLinks() {
    return (
        <div className={classes.socials}>
            {SOCIAL_LINKS.map(link => (
                <HyperLink key={link.label} to={link.url} noUnderLine lone style={{ margin: 0 }} label={link.label} target="_blank">
                    <WithTooltip tooltipText={link.label}>{link.icon}</WithTooltip>
                </HyperLink>
            ))}
        </div>
    );
}
