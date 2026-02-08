import * as React from 'react';
import classNames from 'classnames';

interface Props {
    children: React.ReactNode;
    className?: string;
}

export const Card: React.FC<Props> = ({ children, className }) => {
    return (
        <div className={classNames('rounded-2xl border border-white border-opacity-10 bg-transparent bg-opacity-5 backdrop-blur-xl shadow-2xl', className)}>
            {children}
        </div>
    );
};
