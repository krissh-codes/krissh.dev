import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import './globals.scss';

function removePreloader() {
    const preloader = document.getElementById('app-preloader');
    if (!preloader) return;

    preloader.classList.add('fade-out');
    preloader.addEventListener(
        'transitionend',
        () => {
            preloader.remove();
            document.getElementById('preloader-styles')?.remove();
        },
        { once: true }
    );
}

function bootstrap() {
    const rootElement = document.querySelector('#root')!;
    const root = createRoot(rootElement);
    root.render(
        <StrictMode>
            <App />
        </StrictMode>
    );

    requestAnimationFrame(() => requestAnimationFrame(removePreloader));
}

bootstrap();
