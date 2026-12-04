import { type ReactNode, useEffect, useRef, useState } from 'react';

interface SlideUpProps {
    children: ReactNode;
    distance?: string;
    triggerOnce?: boolean;
    cascade?: boolean;
    damping?: number;
    delay?: number;
    fraction?: number;
}

export function SlideUp({ children, distance = '2.4rem', delay = 0 }: SlideUpProps) {
    const ref = useRef<HTMLDivElement>(null);
    const [isVisible, setIsVisible] = useState(() => {
        if (typeof window === 'undefined') return true;
        return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    });

    useEffect(() => {
        if (isVisible) return;
        const element = ref.current;
        if (!element) return;

        const revealIfReached = () => {
            const rect = element.getBoundingClientRect();
            if (rect.top <= window.innerHeight * 0.96) {
                setIsVisible(true);
                return true;
            }
            return false;
        };

        if (revealIfReached()) return;

        const observer = new IntersectionObserver(
            entries => {
                for (const entry of entries) {
                    if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight) {
                        setIsVisible(true);
                        observer.disconnect();
                        break;
                    }
                }
            },
            { threshold: 0.01 }
        );

        observer.observe(element);

        // Ensure direct anchor jumps / programmatic scrolls past an element also reveal it
        const onScrollOrHash = () => {
            if (revealIfReached()) {
                observer.disconnect();
                window.removeEventListener('scroll', onScrollOrHash);
                window.removeEventListener('hashchange', onScrollOrHash);
            }
        };

        window.addEventListener('scroll', onScrollOrHash, { passive: true });
        window.addEventListener('hashchange', onScrollOrHash);

        return () => {
            observer.disconnect();
            window.removeEventListener('scroll', onScrollOrHash);
            window.removeEventListener('hashchange', onScrollOrHash);
        };
    }, [isVisible]);

    return (
        <div
            ref={ref}
            style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : `translateY(${distance})`,
                transition: `opacity 0.55s cubic-bezier(0.2, 0.8, 0.2, 1) ${delay}ms, transform 0.55s cubic-bezier(0.2, 0.8, 0.2, 1) ${delay}ms`
            }}
        >
            {children}
        </div>
    );
}
