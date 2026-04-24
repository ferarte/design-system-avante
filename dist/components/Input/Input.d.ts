import { InputHTMLAttributes, ReactNode } from 'react';
export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'prefix'> {
    label?: string;
    hint?: string;
    error?: string;
    prefix?: ReactNode;
    suffix?: ReactNode;
    size?: 'sm' | 'md';
}
export declare const Input: import('react').ForwardRefExoticComponent<InputProps & import('react').RefAttributes<HTMLInputElement>>;
