import { type CSSProperties, type PointerEvent as ReactPointerEvent, useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Reveal, useReveal } from '@animations';
import classes from './m3-shapes.module.scss';

export type M3ShapeVariant = 'scallop' | 'clover' | 'oval' | 'squircle' | 'arch' | 'cookie';

export interface M3EasterEgg {
    message: string;
    badge?: string;
    accentColor?: string;
}

interface M3ShapeProps {
    variant: M3ShapeVariant;
    className?: string;
    style?: CSSProperties;
    spin?: boolean;
    reveal?: boolean;
    immediate?: boolean;
    revealed?: boolean;
    delay?: number;
    easterEgg?: M3EasterEgg | string;
}

interface PopoverCoords {
    top: number;
    left: number;
    arrowLeft: number;
    placement: 'top' | 'bottom';
}

const EGG_OPEN_EVENT = 'krissh:egg-open';

function renderVariantSvg(variant: M3ShapeVariant, svgClass: string) {
    return (
        <svg viewBox="0 0 100 100" fill="currentColor" aria-hidden="true" className={svgClass}>
            {variant === 'scallop' && (
                <path d="M50,4 C56,4 60,11 66,13 C72,15 79,10 84,15 C89,20 84,27 86,33 C88,39 96,43 96,50 C96,57 88,61 86,67 C84,73 89,80 84,85 C79,90 72,85 66,87 C60,89 56,96 50,96 C44,96 40,89 34,87 C28,85 21,90 16,85 C11,80 16,73 14,67 C12,61 4,57 4,50 C4,43 12,39 14,33 C16,27 11,20 16,15 C21,10 28,15 34,13 C40,11 44,4 50,4 Z" />
            )}

            {variant === 'clover' && (
                <path d="M50,10 C65,10 73,22 68,34 C80,29 90,37 90,50 C90,63 80,71 68,66 C73,78 65,90 50,90 C35,90 27,78 32,66 C20,71 10,63 10,50 C10,37 20,29 32,34 C27,22 35,10 50,10 Z" />
            )}

            {variant === 'oval' && (
                <path d="M81.1,18.9 C70.7,8.5 64.6,6.6 54.5,7.6 C44.0,8.8 37.7,12.0 24.9,24.9 C12.0,37.7 8.8,44.0 7.6,54.5 C6.6,64.6 8.5,70.7 18.9,81.1 C29.3,91.5 35.4,93.4 45.5,92.4 C56.0,91.2 62.3,88.0 75.1,75.1 C88.0,62.3 91.2,56.0 92.4,45.5 C93.4,35.4 91.5,29.3 81.1,18.9 Z" />
            )}

            {variant === 'squircle' && <rect x="14" y="14" width="72" height="72" rx="24" transform="rotate(15 50 50)" />}

            {variant === 'arch' && <path d="M16,88 L16,48 C16,27 31,12 50,12 C69,12 84,27 84,48 L84,88 C84,91.5 81.5,94 78,94 L22,94 C18.5,94 16,91.5 16,88 Z" />}

            {variant === 'cookie' && (
                <path d="M87.0,50.0 C87.0,60.6 97.4,73.3 85.4,85.4 C73.3,97.4 60.6,87.0 50.0,87.0 C39.4,87.0 26.7,97.4 14.6,85.4 C2.6,73.3 13.0,60.6 13.0,50.0 C13.0,39.4 2.6,26.7 14.6,14.6 C26.7,2.6 39.4,13.0 50.0,13.0 C60.6,13.0 73.3,2.6 85.4,14.6 C97.4,26.7 87.0,39.4 87.0,50.0 Z" />
            )}
        </svg>
    );
}

export function M3Shape({ variant, className, style, spin = false, reveal = false, immediate = false, revealed, delay = 0, easterEgg }: M3ShapeProps) {
    const eggConfig: M3EasterEgg | null = typeof easterEgg === 'string' ? { message: easterEgg } : (easterEgg ?? null);
    const hasCustomAccent = Boolean(eggConfig?.accentColor);

    const [isHovered, setIsHovered] = useState(false);
    const [isPinned, setIsPinned] = useState(false);
    const [isFound, setIsFound] = useState(false);
    const [isPopping, setIsPopping] = useState(false);
    const [coords, setCoords] = useState<PopoverCoords | null>(null);

    const instanceId = useId();
    const popoverId = useId();
    const triggerRef = useRef<HTMLButtonElement>(null);
    const popoverRef = useRef<HTMLDivElement>(null);
    const hoverTimeoutRef = useRef<number | null>(null);
    const popTimeoutRef = useRef<number | null>(null);

    const isOpen = Boolean(eggConfig && (isHovered || isPinned));

    const clearHoverTimeout = useCallback(() => {
        if (hoverTimeoutRef.current !== null) {
            window.clearTimeout(hoverTimeoutRef.current);
            hoverTimeoutRef.current = null;
        }
    }, []);

    const closeEgg = useCallback(() => {
        clearHoverTimeout();
        setIsHovered(false);
        setIsPinned(false);
    }, [clearHoverTimeout]);

    const announceOpen = useCallback(() => {
        window.dispatchEvent(new CustomEvent<string>(EGG_OPEN_EVENT, { detail: instanceId }));
    }, [instanceId]);

    const updatePosition = useCallback(() => {
        const triggerEl = triggerRef.current;
        const popoverEl = popoverRef.current;
        if (!triggerEl || !popoverEl) return;

        const rect = triggerEl.getBoundingClientRect();
        const viewportHeight = window.innerHeight;
        const viewportWidth = window.innerWidth;

        if (rect.bottom < 0 || rect.top > viewportHeight) {
            closeEgg();
            return;
        }

        const popRect = popoverEl.getBoundingClientRect();
        const edgeMargin = 16;
        const gap = 12;
        const navClearance = 84;

        const triggerCenterX = rect.left + rect.width / 2;
        const minLeft = edgeMargin;
        const maxLeft = Math.max(edgeMargin, viewportWidth - popRect.width - edgeMargin);
        const left = Math.min(Math.max(minLeft, triggerCenterX - popRect.width / 2), maxLeft);
        const arrowLeft = Math.min(Math.max(18, triggerCenterX - left), popRect.width - 18);

        const canPlaceTop = rect.top - popRect.height - gap >= navClearance;
        const placement: 'top' | 'bottom' = canPlaceTop ? 'top' : 'bottom';
        const top = placement === 'top' ? rect.top - popRect.height - gap : rect.bottom + gap;

        setCoords({ top, left, arrowLeft, placement });
    }, [closeEgg]);

    useLayoutEffect(() => {
        if (!isOpen) return;
        updatePosition();
    }, [isOpen, updatePosition]);

    useEffect(() => {
        if (!isOpen) return;

        let rafId: number | null = null;
        const schedulePosition = () => {
            if (rafId !== null) return;
            rafId = window.requestAnimationFrame(() => {
                rafId = null;
                updatePosition();
            });
        };

        const onOtherEggOpen = (event: Event) => {
            const customEvent = event as CustomEvent<string>;
            if (customEvent.detail !== instanceId) {
                closeEgg();
            }
        };

        const onPointerDown = (event: PointerEvent) => {
            const target = event.target as Node;
            if (triggerRef.current?.contains(target) || popoverRef.current?.contains(target)) {
                return;
            }
            closeEgg();
        };

        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                closeEgg();
                triggerRef.current?.focus();
            }
        };

        window.addEventListener('scroll', schedulePosition, { passive: true });
        window.addEventListener('resize', schedulePosition);
        window.addEventListener(EGG_OPEN_EVENT, onOtherEggOpen);
        window.addEventListener('pointerdown', onPointerDown);
        window.addEventListener('keydown', onKeyDown);

        return () => {
            if (rafId !== null) window.cancelAnimationFrame(rafId);
            window.removeEventListener('scroll', schedulePosition);
            window.removeEventListener('resize', schedulePosition);
            window.removeEventListener(EGG_OPEN_EVENT, onOtherEggOpen);
            window.removeEventListener('pointerdown', onPointerDown);
            window.removeEventListener('keydown', onKeyDown);
        };
    }, [closeEgg, instanceId, isOpen, updatePosition]);

    useEffect(() => {
        return () => {
            clearHoverTimeout();
            if (popTimeoutRef.current !== null) {
                window.clearTimeout(popTimeoutRef.current);
            }
        };
    }, [clearHoverTimeout]);

    const triggerPop = () => {
        if (popTimeoutRef.current !== null) {
            window.clearTimeout(popTimeoutRef.current);
        }
        setIsPopping(true);
        popTimeoutRef.current = window.setTimeout(() => {
            setIsPopping(false);
            popTimeoutRef.current = null;
        }, 420);
    };

    const handleTriggerPointerEnter = (event: ReactPointerEvent<HTMLButtonElement>) => {
        if (event.pointerType !== 'mouse') return;
        clearHoverTimeout();
        announceOpen();
        setIsHovered(true);
        setIsFound(true);
    };

    const handleTriggerPointerLeave = (event: ReactPointerEvent<HTMLButtonElement>) => {
        if (event.pointerType !== 'mouse') return;
        clearHoverTimeout();
        hoverTimeoutRef.current = window.setTimeout(() => {
            setIsHovered(false);
        }, 140);
    };

    const handlePopoverPointerEnter = (event: ReactPointerEvent<HTMLDivElement>) => {
        if (event.pointerType !== 'mouse') return;
        clearHoverTimeout();
    };

    const handlePopoverPointerLeave = (event: ReactPointerEvent<HTMLDivElement>) => {
        if (event.pointerType !== 'mouse') return;
        clearHoverTimeout();
        hoverTimeoutRef.current = window.setTimeout(() => {
            setIsHovered(false);
        }, 140);
    };

    const handleTriggerClick = () => {
        clearHoverTimeout();
        triggerPop();
        setIsFound(true);
        if (isPinned) {
            setIsPinned(false);
            setIsHovered(false);
            setCoords(null);
        } else {
            announceOpen();
            setIsPinned(true);
        }
    };

    const outerClass = [classes.shape, eggConfig ? classes.shape__egg : '', className].filter(Boolean).join(' ');
    const svgClass = [classes.shape__svg, spin ? classes.shape__spin : ''].filter(Boolean).join(' ');
    const svg = renderVariantSvg(variant, svgClass);

    const content = eggConfig ? (
        <button
            ref={triggerRef}
            type="button"
            className={classes.shape__egg_btn}
            aria-label={`Easter egg (${variant} shape)`}
            aria-expanded={isOpen}
            aria-controls={isOpen ? popoverId : undefined}
            data-open={isOpen}
            data-found={isFound}
            data-popping={isPopping}
            onPointerEnter={handleTriggerPointerEnter}
            onPointerLeave={handleTriggerPointerLeave}
            onClick={handleTriggerClick}
        >
            {svg}
        </button>
    ) : (
        svg
    );

    const popoverStyle: CSSProperties = {
        top: coords ? `${coords.top}px` : '0px',
        left: coords ? `${coords.left}px` : '0px',
        visibility: coords ? 'visible' : 'hidden',
        '--egg-arrow-left': coords ? `${coords.arrowLeft}px` : '50%',
        ...(eggConfig?.accentColor ? { '--egg-accent': eggConfig.accentColor } : {})
    } as CSSProperties;

    const popover =
        isOpen && eggConfig && typeof document !== 'undefined'
            ? createPortal(
                  <div
                      ref={popoverRef}
                      id={popoverId}
                      role="status"
                      aria-live="polite"
                      className={classes.egg_popover}
                      data-placement={coords?.placement ?? 'top'}
                      data-ready={Boolean(coords)}
                      style={popoverStyle}
                      onPointerEnter={handlePopoverPointerEnter}
                      onPointerLeave={handlePopoverPointerLeave}
                  >
                      <div className={classes.egg_popover__header}>
                          <span className={classes.egg_popover__mini_shape} aria-hidden="true">
                              {renderVariantSvg(variant, classes.egg_popover__mini_svg)}
                          </span>
                          <span className={classes.egg_popover__badge}>{eggConfig.badge ?? 'Easter Egg'}</span>
                      </div>
                      <p className={classes.egg_popover__message}>{eggConfig.message}</p>
                      <span className={classes.egg_popover__arrow} aria-hidden="true" />
                  </div>,
                  document.body
              )
            : null;

    if (reveal) {
        return (
            <>
                <Reveal
                    as="span"
                    variant="scale"
                    scaleFrom={0.78}
                    distance="0rem"
                    duration={720}
                    delay={delay}
                    immediate={immediate}
                    revealed={revealed}
                    className={outerClass}
                    style={style}
                    aria-hidden={eggConfig ? undefined : true}
                    data-open={eggConfig ? isOpen : undefined}
                    data-found={eggConfig ? isFound : undefined}
                    data-custom-accent={hasCustomAccent || undefined}
                >
                    {content}
                </Reveal>
                {popover}
            </>
        );
    }

    return (
        <>
            <span
                className={outerClass}
                style={style}
                aria-hidden={eggConfig ? undefined : true}
                data-open={eggConfig ? isOpen : undefined}
                data-found={eggConfig ? isFound : undefined}
                data-custom-accent={hasCustomAccent || undefined}
            >
                {content}
            </span>
            {popover}
        </>
    );
}

export function SquigglyDivider({ className }: { className?: string }) {
    const [ref, isRevealed] = useReveal<HTMLDivElement>({ threshold: 0.2 });

    return (
        <div ref={ref} className={[classes.divider, className].filter(Boolean).join(' ')} data-revealed={isRevealed} aria-hidden="true">
            <svg viewBox="0 0 274 18" fill="none" className={classes.divider__svg}>
                <path
                    d="M4,9 Q11,2 18,9 T32,9 T46,9 T60,9 T74,9 T88,9 T102,9 T116,9 T130,9 T144,9 T158,9 T172,9 T186,9 T200,9 T214,9 T228,9 T242,9 T256,9 T270,9"
                    stroke="currentColor"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    pathLength={1}
                    className={classes.divider__path}
                />
            </svg>
        </div>
    );
}
