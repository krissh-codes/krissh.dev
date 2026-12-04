import { lazy, Suspense } from 'react';
import { SquigglyDivider } from '@components';
import { About } from '@sections/about';
import { Hero } from '@sections/hero';

const TechnicalExpertise = lazy(() => import('@sections/technical-expertise').then(module => ({ default: module.TechnicalExpertise })));
const Experience = lazy(() => import('@sections/experience').then(module => ({ default: module.Experience })));
const Projects = lazy(() => import('@sections/projects').then(module => ({ default: module.Projects })));
const Statistics = lazy(() => import('@sections/statistics').then(module => ({ default: module.Statistics })));
const Contact = lazy(() => import('@sections/contact').then(module => ({ default: module.Contact })));
const Footer = lazy(() => import('@components/Footer').then(module => ({ default: module.Footer })));

const sectionFallback = <section className="section__container" aria-busy={true} style={{ minHeight: '24rem' }} />;

export function App() {
    return (
        <>
            <Hero />
            <main id="main-content" tabIndex={-1}>
                <About />
                <Suspense fallback={sectionFallback}>
                    <TechnicalExpertise />
                </Suspense>
                <SquigglyDivider />
                <Suspense fallback={sectionFallback}>
                    <Experience />
                </Suspense>
                <Suspense fallback={sectionFallback}>
                    <Projects />
                </Suspense>
                <Suspense fallback={sectionFallback}>
                    <Statistics />
                </Suspense>
                <Suspense fallback={sectionFallback}>
                    <Contact />
                </Suspense>
                <Suspense fallback={sectionFallback}>
                    <Footer />
                </Suspense>
            </main>
        </>
    );
}
