import * as React from 'react';
import classNames from 'classnames';
import { Link } from 'react-router-dom';
import { LogoIcon } from '../../assets/images/LogoIcon';
import { Button } from '../common';

interface Props {
    isLoggedIn: boolean;
    onHamburgerClick: () => void;
    mobileWallet?: string;
    pathname: string;
}

export const Header: React.FC<Props> = ({ isLoggedIn, onHamburgerClick, mobileWallet, pathname }) => {
    const [menuOpen, setMenuOpen] = React.useState(false);

    const links = [
        { to: '/trading', label: 'Trading' },
        { to: '/markets', label: 'Markets' },
        { to: '/wallets', label: 'Wallets' },
        { to: '/profile', label: 'Profile' },
    ];

    const renderLink = (to: string, label: string) => (
        <Link
            key={to}
            to={to}
            className={classNames(
                'text-sm font-medium transition hover:text-cyan-300',
                pathname.includes(to) ? 'text-cyan-300' : 'text-slate-200',
            )}
            onClick={() => setMenuOpen(false)}
        >
            {label}
        </Link>
    );

    return (
        <header className="sticky top-0 z-50 border-b border-white border-opacity-10 bg-gray-900 bg-opacity-80 backdrop-blur-xl">
            <div className="mx-auto flex w-full max-w-screen-2xl items-center justify-between px-4 py-3 md:px-6">
                <div className="flex items-center gap-3">
                    <button className="inline-flex md:hidden" onClick={onHamburgerClick}>
                        <span className="sr-only">Open menu</span>
                        <span className="h-0.5 w-5 bg-white" />
                    </button>
                    <Link to="/" className="inline-flex items-center">
                        <LogoIcon className="h-8 w-auto" />
                    </Link>
                </div>

                <nav className="hidden items-center gap-8 md:flex">
                    {links.map(link => renderLink(link.to, link.label))}
                </nav>

                <div className="hidden items-center gap-2 md:flex">
                    {isLoggedIn ? (
                        <div className="flex items-center gap-2 rounded-xl border border-white border-opacity-10 bg-white bg-opacity-5 px-2 py-1">
                            <Link to="/wallets" className="rounded-lg bg-white bg-opacity-5 px-3 py-2 text-xs text-slate-200 hover:bg-opacity-10">
                                Wallet
                            </Link>
                            <Link to="/profile" className="rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 px-3 py-2 text-xs font-semibold text-white">
                                Profile
                            </Link>
                        </div>
                    ) : (
                        <>
                            <Link to="/signin" className="rounded-lg bg-white bg-opacity-5 px-3 py-2 text-xs text-slate-200 hover:bg-opacity-10">
                                Sign In
                            </Link>
                            <Link to="/signup" className="rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 px-3 py-2 text-xs font-semibold text-white">
                                Start
                            </Link>
                        </>
                    )}
                </div>

                <button className="inline-flex rounded-lg border border-white border-opacity-20 bg-white bg-opacity-5 px-3 py-2 text-xs text-white md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
                    {mobileWallet || 'Menu'}
                </button>
            </div>

            {menuOpen && (
                <div className="border-t border-white border-opacity-10 bg-gray-900 px-4 py-3 md:hidden">
                    <div className="flex flex-col gap-3">
                        {links.map(link => renderLink(link.to, link.label))}
                        {isLoggedIn ? (
                            <>
                                <Link to="/wallets" className="text-sm text-slate-200" onClick={() => setMenuOpen(false)}>Wallet</Link>
                                <Link to="/profile" className="text-sm text-slate-200" onClick={() => setMenuOpen(false)}>Profile</Link>
                            </>
                        ) : (
                            <div className="mt-2 flex gap-2">
                                <Button className="flex-1" href="/signin" variant="ghost">Sign In</Button>
                                <Button className="flex-1" href="/signup">Sign Up</Button>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </header>
    );
};
