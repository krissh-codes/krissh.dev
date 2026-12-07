import { useState } from 'react';
import type { MessagePayload } from '@common-types';

export enum MailerStates {
    READY,
    IN_PROGRESS,
    SUCCESS,
    FAILURE
}

export function useMailer(): [MailerStates, typeof sendMail] {
    const [status, setStatus] = useState<MailerStates>(MailerStates.READY);

    async function sendMail(payload: MessagePayload) {
        setStatus(MailerStates.IN_PROGRESS);
        try {
            const response = await fetch('/api/message', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(payload)
            });

            if (!response.ok) {
                throw new Error(`Request failed with status ${response.status}`);
            }

            setStatus(MailerStates.SUCCESS);
            setTimeout(() => setStatus(MailerStates.READY), 5000);
        } catch (error) {
            setStatus(MailerStates.FAILURE);
            setTimeout(() => setStatus(MailerStates.READY), 4000);
            console.error(error);
        }
    }

    return [status, sendMail];
}
