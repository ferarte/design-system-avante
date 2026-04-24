import { HTMLAttributes } from 'react';
export type BadgeVariant = 'primary' | 'success' | 'warning' | 'error' | 'neutral';
export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
    variant?: BadgeVariant;
    dot?: boolean;
}
export declare function Badge({ variant, dot, children, className, ...props }: BadgeProps): import("react/jsx-runtime").JSX.Element;
