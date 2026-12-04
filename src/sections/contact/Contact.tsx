import { type FormEvent, useRef } from 'react';
import { LuCircleAlert, LuCircleCheck, LuMail, LuSend } from 'react-icons/lu';
import { Reveal, SlideUp } from '@animations';
import { Button, M3Shape, TextArea, TextInput } from '@components';
import { MailerStates, useMailer } from '@hooks';
import classes from './contact.module.scss';

export function Contact() {
    const [mailerStatus, sendMail] = useMailer();
    const formRef = useRef<HTMLFormElement>(null);

    const isSending = mailerStatus === MailerStates.IN_PROGRESS;
    const isSuccess = mailerStatus === MailerStates.SUCCESS;
    const isFailure = mailerStatus === MailerStates.FAILURE;

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        const fromEmail = formData.get('email')?.toString().trim() ?? '';
        const fromName = formData.get('name')?.toString().trim() ?? '';
        const message = formData.get('message')?.toString().trim() ?? '';

        if (!fromEmail || !fromName || !message) return;
        if (formData.get('1201307') !== '') return;

        await sendMail({ from: { email: fromEmail, name: fromName }, message });
        formRef.current?.reset();
    };

    return (
        <section id="contact" className={classes.contact}>
            <div className={`band__wave ${classes.contact__banner}`}>
                <svg className="band__wave-edge" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M0,0 L1440,0 L1440,26 C1100,90 340,90 0,26 Z" />
                </svg>

                <Reveal
                    variant="fade"
                    duration={750}
                    className={`section__watermark section__watermark--on-band ${classes.contact__watermark}`}
                    aria-hidden="true"
                >
                    CONTACT
                </Reveal>

                <M3Shape variant="clover" className={`${classes.contact__banner_deco} ${classes.contact__banner_deco_left}`} spin reveal delay={100} />
                <M3Shape variant="oval" className={`${classes.contact__banner_deco} ${classes.contact__banner_deco_right}`} reveal delay={180} />

                <div className={`section__container ${classes.contact__banner_inner}`}>
                    <SlideUp distance="1.8rem">
                        <header className="section__header-centered section__header-centered--on-band" style={{ marginBottom: 0 }}>
                            <p className="section__eyebrow">
                                <LuMail aria-hidden="true" />
                                <span>Contact Me</span>
                            </p>
                            <h2>Get in Touch</h2>
                        </header>
                    </SlideUp>
                </div>

                <svg className="band__wave-edge" viewBox="0 0 1440 70" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M0,44 C360,-4 1080,-4 1440,44 L1440,70 L0,70 Z" />
                </svg>
            </div>

            <div className={`section__container ${classes.contact__form_wrap}`}>
                <M3Shape variant="arch" className={`${classes.contact__deco} ${classes.contact__deco_left}`} reveal delay={120} />
                <M3Shape variant="cookie" className={`${classes.contact__deco} ${classes.contact__deco_right}`} spin reveal delay={200} />

                <Reveal variant="scale" scaleFrom={0.96} distance="2.2rem" duration={620} delay={60}>
                    <form ref={formRef} className={classes.contact__form} onSubmit={handleSubmit}>
                        <TextInput name="name" id="name" label="Name" placeholder="Your name" autoComplete="name" required />
                        <TextInput name="email" id="email" type="email" label="Email" placeholder="you@example.com" autoComplete="email" required />
                        <TextArea name="message" id="message" label="Message" placeholder="Tell me about your project or idea..." required minLength={20} />

                        {/* Spam prevention honeypot */}
                        <input
                            inert
                            aria-hidden="true"
                            tabIndex={-1}
                            autoComplete="off"
                            id="bt1201307"
                            name="1201307"
                            type="text"
                            className={classes.contact__bt1201307}
                        />

                        {(isSuccess || isFailure) && (
                            <div
                                className={classes.contact__status}
                                data-status={isSuccess ? 'success' : 'error'}
                                role="status"
                                aria-live="polite"
                            >
                                {isSuccess ? (
                                    <>
                                        <LuCircleCheck aria-hidden="true" />
                                        <span>Thanks for reaching out! Your message has been sent.</span>
                                    </>
                                ) : (
                                    <>
                                        <LuCircleAlert aria-hidden="true" />
                                        <span>Something went wrong sending your message. Please try again or email me@krissh.dev.</span>
                                    </>
                                )}
                            </div>
                        )}

                        <div className={classes.contact__submit}>
                            <Button disabled={isSending} type="submit" tone="outline" specialIcon={<LuSend />}>
                                {isSending ? 'Sending...' : 'Send Message'}
                            </Button>
                        </div>
                    </form>
                </Reveal>
            </div>
        </section>
    );
}
