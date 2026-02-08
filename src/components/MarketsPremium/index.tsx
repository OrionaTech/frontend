import * as React from 'react';
import { Decimal } from '../../components';
import { Market, Ticker } from '../../modules/public/markets';
import { Card, Input } from '../common';

interface Props {
    markets: Market[];
    tickers: { [pair: string]: Ticker };
}

const renderSparkline = (positive: boolean) => {
    const points = positive
        ? '0,26 10,22 20,24 30,18 40,16 50,11 60,8 70,10 80,7 90,4 100,6'
        : '0,6 10,9 20,7 30,12 40,14 50,18 60,16 70,20 80,23 90,24 100,26';

    return (
        <svg viewBox="0 0 100 30" className="h-8 w-24">
            <polyline
                points={points}
                fill="none"
                stroke={positive ? '#10b981' : '#f43f5e'}
                strokeWidth="2"
                strokeLinecap="round"
            />
        </svg>
    );
};

export const MarketsPremium: React.FC<Props> = ({ markets, tickers }) => {
    const [query, setQuery] = React.useState('');

    const filtered = React.useMemo(() => {
        const lower = query.toLowerCase();

        return markets.filter(m => m.name.toLowerCase().includes(lower) || m.id.toLowerCase().includes(lower));
    }, [markets, query]);

    return (
        <main className="min-h-screen bg-gray-900 px-4 py-6 text-white md:px-8">
            <div className="mx-auto max-w-screen-2xl">
                <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <h1 className="text-3xl font-bold">Markets</h1>
                    <div className="w-full md:w-80">
                        <Input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search coins" />
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                    {filtered.map(market => {
                        const ticker = tickers[market.id];
                        const change = (ticker && ticker.price_change_percent) || '+0.00%';
                        const positive = !change.includes('-');

                        return (
                            <Card key={market.id} className="p-5 transition duration-200 hover:scale-105 hover:border-cyan-400 hover:border-opacity-40">
                                <div className="mb-3 flex items-start justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-sm font-bold text-white">
                                            {market.base_unit.toUpperCase().slice(0, 1)}
                                        </div>
                                        <div>
                                            <div className="font-semibold">{market.name}</div>
                                            <div className="text-xs text-slate-400">{market.base_unit.toUpperCase()}/{market.quote_unit.toUpperCase()}</div>
                                        </div>
                                    </div>
                                    {renderSparkline(positive)}
                                </div>
                                <div className="text-2xl font-bold">
                                    {ticker ? Decimal.format(ticker.last, market.price_precision, ',') : '0.00'}
                                </div>
                                <div className={positive ? 'mt-1 text-sm font-medium text-emerald-400' : 'mt-1 text-sm font-medium text-rose-400'}>
                                    {change} (24h)
                                </div>
                            </Card>
                        );
                    })}
                </div>
            </div>
        </main>
    );
};
