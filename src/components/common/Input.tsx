import * as React from 'react';
import classNames from 'classnames';

interface Props {
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    placeholder?: string;
    className?: string;
}

export const Input: React.FC<Props> = ({ value, onChange, placeholder, className }) => {
    return (
        <input
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            className={classNames('w-full rounded-xl border border-white border-opacity-20 bg-white bg-opacity-5 px-4 py-3 text-white placeholder-gray-400 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500', className)}
        />
    );
};
