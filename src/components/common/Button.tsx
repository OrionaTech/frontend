import * as React from 'react';
import classNames from 'classnames';

interface Props {
    children: React.ReactNode;
    className?: string;
    onClick?: () => void;
    type?: 'button' | 'submit' | 'reset';
    href?: string;
    variant?: 'primary' | 'buy' | 'sell' | 'ghost';
}

export const Button: React.FC<Props> = ({ children, className, onClick, type = 'button', href, variant = 'primary' }) => {
    const base = 'inline-flex items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold tracking-wide transition-all duration-200';
    const style = {
        primary: 'text-white bg-gradient-to-r from-cyan-500 to-blue-600 hover:scale-105 hover:shadow-lg',
        buy: 'text-white bg-gradient-to-r from-green-500 to-emerald-600 hover:scale-105 hover:shadow-lg',
        sell: 'text-white bg-gradient-to-r from-red-500 to-rose-600 hover:scale-105 hover:shadow-lg',
        ghost: 'text-white bg-dark bg-opacity-5 border border-white border-opacity-20 hover:bg-opacity-10',
    };

    const cls = classNames(base, style[variant], className);

    if (href) {
        return <a href={href} className={cls}>{children}</a>;
    }

    return (
        <button type={type} onClick={onClick} className={cls}>
            {children}
        </button>
    );
};
