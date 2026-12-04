import { Reveal, type RevealProps } from './Reveal';

export type SlideUpProps = Omit<RevealProps, 'variant'>;

export function SlideUp(props: SlideUpProps) {
    return <Reveal variant="up" {...props} />;
}
