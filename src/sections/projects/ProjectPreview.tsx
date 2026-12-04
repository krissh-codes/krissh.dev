import { Reveal } from '@animations';
import type { FeaturedProject } from './data';
import classes from './projects.module.scss';

export function ProjectPreview({ project, revealed }: { project: FeaturedProject; revealed?: boolean }) {
    if (project.image) {
        return (
            <Reveal
                variant="scale"
                scaleFrom={0.95}
                distance="2rem"
                duration={640}
                revealed={revealed}
                className={classes.project__media}
                style={{}}
                {...{ 'data-orientation': project.imageOrientation ?? 'landscape' }}
            >
                <img src={project.image} alt={`${project.title} preview`} loading="lazy" decoding="async" />
            </Reveal>
        );
    }

    return (
        <Reveal
            variant="scale"
            scaleFrom={0.95}
            distance="2rem"
            duration={640}
            revealed={revealed}
            className={classes.project__media}
            aria-hidden="true"
        >
            <div className={classes.preview_chrome}>
                <div className={classes.preview_dots}>
                    <span />
                    <span />
                    <span />
                </div>
                <span className={classes.preview_tag}>Preview</span>
            </div>

            <div className={classes.preview_body} data-kind={project.previewKind}>
                {project.previewKind === 'metrics' && (
                    <svg viewBox="0 0 360 190" fill="none" className={classes.preview_svg}>
                        <rect x="16" y="18" width="96" height="44" rx="8" className={classes.svg_surface} />
                        <rect x="132" y="18" width="96" height="44" rx="8" className={classes.svg_surface} />
                        <rect x="248" y="18" width="96" height="44" rx="8" className={classes.svg_surface} />
                        <rect x="16" y="78" width="328" height="96" rx="10" className={classes.svg_surface} />
                        <path
                            d="M28 152 C 74 148, 92 108, 134 116 C 176 124, 198 92, 238 104 C 276 114, 300 88, 332 94"
                            className={classes.svg_accent_stroke}
                            strokeWidth="3"
                            strokeLinecap="round"
                        />
                        <circle cx="134" cy="116" r="4.5" className={classes.svg_accent_fill} />
                        <circle cx="238" cy="104" r="4.5" className={classes.svg_accent_fill} />
                    </svg>
                )}

                {project.previewKind === 'canvas' && (
                    <svg viewBox="0 0 360 190" fill="none" className={classes.preview_svg}>
                        <rect x="22" y="28" width="110" height="58" rx="9" className={classes.svg_surface} />
                        <rect x="228" y="22" width="110" height="58" rx="9" className={classes.svg_surface} />
                        <rect x="128" y="114" width="114" height="58" rx="9" className={classes.svg_surface} />
                        <path d="M132 57 C 178 57, 180 51, 228 51" className={classes.svg_accent_stroke} strokeWidth="2.5" strokeDasharray="5 4" />
                        <path d="M77 86 C 77 126, 98 143, 128 143" className={classes.svg_accent_stroke} strokeWidth="2.5" />
                        <path d="M283 80 C 283 122, 268 143, 242 143" className={classes.svg_accent_stroke} strokeWidth="2.5" />
                        <circle cx="228" cy="51" r="4" className={classes.svg_accent_fill} />
                        <circle cx="128" cy="143" r="4" className={classes.svg_accent_fill} />
                    </svg>
                )}

                {project.previewKind === 'pipeline' && (
                    <svg viewBox="0 0 360 190" fill="none" className={classes.preview_svg}>
                        <rect x="20" y="68" width="76" height="54" rx="10" className={classes.svg_surface} />
                        <rect x="142" y="34" width="76" height="48" rx="10" className={classes.svg_surface} />
                        <rect x="142" y="108" width="76" height="48" rx="10" className={classes.svg_surface} />
                        <rect x="264" y="68" width="76" height="54" rx="10" className={classes.svg_surface} />
                        <path d="M96 95 L142 58 M96 95 L142 132 M218 58 L264 95 M218 132 L264 95" className={classes.svg_accent_stroke} strokeWidth="2.5" />
                        <circle cx="58" cy="95" r="9" className={classes.svg_accent_fill} />
                        <circle cx="302" cy="95" r="9" className={classes.svg_accent_fill} />
                    </svg>
                )}

                {project.previewKind === 'terminal' && (
                    <svg viewBox="0 0 360 190" fill="none" className={classes.preview_svg}>
                        <rect x="20" y="20" width="320" height="150" rx="10" className={classes.svg_surface} />
                        <rect x="38" y="42" width="128" height="10" rx="5" className={classes.svg_accent_fill} />
                        <rect x="38" y="66" width="224" height="8" rx="4" className={classes.svg_muted_fill} />
                        <rect x="38" y="86" width="184" height="8" rx="4" className={classes.svg_muted_fill} />
                        <rect x="38" y="106" width="254" height="8" rx="4" className={classes.svg_muted_fill} />
                        <rect x="38" y="132" width="96" height="12" rx="6" className={classes.svg_accent_fill} />
                    </svg>
                )}
            </div>
        </Reveal>
    );
}
