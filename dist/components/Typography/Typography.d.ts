import { HTMLAttributes, ElementType } from 'react';
type TypographyVariant = 'display-lg' | 'display-md' | 'display-sm' | 'heading-xl' | 'heading-lg' | 'heading-md' | 'heading-sm' | 'heading-xs' | 'body-lg' | 'body-md' | 'body-sm' | 'label-lg' | 'label-md' | 'label-sm' | 'caption' | 'overline';
export interface TypographyProps extends HTMLAttributes<HTMLElement> {
    variant?: TypographyVariant;
    as?: ElementType;
    color?: string;
}
export declare function Typography({ variant, as, color, style, className, children, ...props }: TypographyProps): import("react/jsx-runtime").JSX.Element;
export {};
