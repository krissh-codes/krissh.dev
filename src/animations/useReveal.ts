import { useEffect, useRef, useState } from 'react';

export interface UseRevealOptions {
    immediate?: boolean;
    threshold?: number;
    rootMargin?: string;
}

export function prefersReducedMotion(): boolean {
    if (typeof window === 'undefined') return true;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function useReveal<T extends HTMLElement = HTMLDivElement>({
    immediate = false,
    threshold = 0.01,
    rootMargin = '0px 0px -3% 0px'
}: UseRevealOptions = {}) {
    const ref = useRef<T>(null);
    const [isRevealed, setIsRevealed] = useState(() => immediate || prefersReducedMotion());

    useEffect(() => {
        if (isRevealed) return;
        const element = ref.current;
        if (!element) return;

        let rafId: number | null = null;

        const triggerReveal = () => {
            if (rafId !== null) return;
            rafId = window.requestAnimationFrame(() => {
                setIsRevealed(true);
            });
        };

        const isReached = () => {
            const rect = element.getBoundingClientRect();
            return rect.top <= window.innerHeight * 0.96;
        };

        const cleanupListeners = (observer: IntersectionObserver) => {
            observer.disconnect();
            window.removeEventListener('scroll', onScrollOrHash);
            window.removeEventListener('hashchange', onScrollOrHash);
        };

        if (isReached()) {
            triggerReveal();
            return () => {
                if (rafId !== null) window.cancelAnimationFrame(rafId);
            };
        }

        const observer = new IntersectionObserver(
            entries => {
                for (const entry of entries) {
                    if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight) {
                        triggerReveal();
                        cleanupListeners(observer);
                        break;
                    }
                }
            },
            { threshold, rootMargin }
        );

        const onScrollOrHash = () => {
            if (isReached()) {
                triggerReveal();
                cleanupListeners(observer);
            }
        };

        observer.observe(element);
        window.addEventListener('scroll', onScrollOrHash, { passive: true });
        window.addEventListener('hashchange', onScrollOrHash);

        return () => {
            if (rafId !== null) window.cancelAnimationFrame(rafId);
            cleanupListeners(observer);
        };
    }, [isRevealed, rootMargin, threshold]);

    return [ref, isRevealed] as const;
}
