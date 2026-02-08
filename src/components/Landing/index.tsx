import * as React from 'react';
import { Link } from 'react-router-dom';
import { Market, Ticker } from '../../modules/public/markets';
import { Button, Card } from '../common';

interface Props {
    markets: Market[];
    tickers: { [pair: string]: Ticker };
}

interface TickerCard {
    id: string;
    name: string;
    price: string;
    change: string;
    positive: boolean;
}

export const Landing: React.FC<Props> = ({ markets, tickers }) => {
    const topFive = React.useMemo(() => {
        return markets.slice(0, 5).map(market => {
            const ticker = tickers[market.id];
            const price = Number((ticker && ticker.last) || 0).toLocaleString(undefined, {
                minimumFractionDigits: 2,
                maximumFractionDigits: market.price_precision,
            });
            const change = (ticker && ticker.price_change_percent) || '+0.00%';

            return {
                id: market.id,
                name: market.name,
                price,
                change,
                positive: !change.includes('-'),
            };
        });
    }, [markets, tickers]);

    const features = [
        { title: 'Ultra Fast Matching', description: 'Engine tuned for active traders and precision entries.' },
        { title: 'Earn Rewards', description: 'Programmatic staking and fee benefits for loyal users.' },
        { title: 'Security First', description: 'Layered controls, risk checks, and reliable account protection.' },
    ];

    return (
        <main className="relative min-h-screen overflow-hidden bg-gray-900 text-white">
            <div
                className="pointer-events-none absolute inset-0"
                style={{
                    background: 'radial-gradient(circle at 15% 20%, rgba(34,211,238,0.22), transparent 36%), radial-gradient(circle at 80% 0%, rgba(37,99,235,0.22), transparent 34%)',
                }}
            />
            <div className="pointer-events-none absolute inset-0 animate-pulse bg-gradient-to-r from-cyan-500 via-blue-600 to-cyan-500 opacity-10" />

            <section className="relative mx-auto max-w-screen-2xl px-4 pb-10 pt-12 md:px-8 md:pt-20">
                <div className="mx-auto max-w-4xl text-center">
                    <p className="mb-4 inline-flex rounded-full border border-cyan-400 border-opacity-40 bg-cyan-500 bg-opacity-10 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-cyan-300">
                        Pro Exchange UI
                    </p>
                    <h1 className="text-4xl font-bold leading-tight md:text-6xl">
                        Trade Crypto. Earn Rewards. Stay Secure.
                    </h1>
                    <p className="mx-auto mt-5 max-w-2xl text-base text-slate-300 md:text-lg">
                        Premium trading experience with real-time markets, deep liquidity visibility, and intuitive execution flow.
                    </p>
                    <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                        <Button className="w-44">Start Trading</Button>
                        <Link to="/markets"><Button className="w-44" variant="ghost">Explore Markets</Button></Link>
                    </div>
                </div>

                <div className="mt-10 grid grid-cols-1 gap-3 md:grid-cols-5">
                    {topFive.map((item: TickerCard) => (
                        <Card key={item.id} className="px-4 py-3">
                            <div className="text-xs text-slate-400">{item.name}</div>
                            <div className="mt-1 text-lg font-semibold text-white">{item.price}</div>
                            <div className={item.positive ? 'text-sm text-emerald-400' : 'text-sm text-rose-400'}>{item.change}</div>
                        </Card>
                    ))}
                </div>

                <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
                    {features.map(feature => (
                        <Card key={feature.title} className="p-6 transition hover:scale-105 hover:border-cyan-400 hover:border-opacity-40">
                            <div className="mb-2 text-lg font-semibold text-white">{feature.title}</div>
                            <div className="text-sm leading-relaxed text-slate-300">{feature.description}</div>
                        </Card>
                    ))}
                </div>
            </section>
        </main>
    );
};
