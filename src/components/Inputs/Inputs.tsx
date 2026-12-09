import type { ChangeEventHandler, InputHTMLAttributes, TextareaHTMLAttributes } from 'react';
import classes from './inputs.module.scss';

export function TextInput(props: TextInputProps) {
    return (
        <div className={classes.input}>
            <label className={classes.input__label} htmlFor={props.id}>
                {props.label}
                {props.required && <span className={classes.input__required} aria-hidden="true">*</span>}
            </label>
            <input
                id={props.id}
                type={props.type ?? 'text'}
                className={classes.input__control}
                name={props.name}
                placeholder={props.placeholder || ''}
                value={props.value}
                onChange={props.onChange}
                autoComplete={props.autoComplete}
                required={props.required}
                minLength={props.minLength}
                maxLength={props.maxLength}
            />
        </div>
    );
}

interface InputProps<ET extends HTMLElement> {
    name: string;
    id: string;
    label: string;
    value?: string;
    placeholder?: string;
    onChange?: ChangeEventHandler<ET>;
    type?: string;
}

type TextInputProps = InputProps<HTMLInputElement> & Pick<InputHTMLAttributes<HTMLInputElement>, 'autoComplete' | 'required' | 'minLength' | 'maxLength'>;
type TextAreaProps = InputProps<HTMLTextAreaElement> & Pick<TextareaHTMLAttributes<HTMLTextAreaElement>, 'autoComplete' | 'required' | 'minLength' | 'maxLength'>;

export function TextArea(props: TextAreaProps) {
    return (
        <div className={classes.input}>
            <label className={classes.input__label} htmlFor={props.id}>
                {props.label}
                {props.required && <span className={classes.input__required} aria-hidden="true">*</span>}
            </label>
            <textarea
                id={props.id}
                className={classes.input__control}
                name={props.name}
                placeholder={props.placeholder || ''}
                value={props.value}
                onChange={props.onChange}
                autoComplete={props.autoComplete}
                required={props.required}
                minLength={props.minLength}
                maxLength={props.maxLength}
            ></textarea>
        </div>
    );
}
