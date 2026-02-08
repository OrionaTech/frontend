import * as React from 'react';
import { Link } from 'react-router-dom';
import { Market, Ticker } from '../../modules/public/markets';
import { MarketDepthsComponent, OrderBook, OrderComponent, TradingChart } from '../../containers';
import { Button, Card } from '../common';

interface Props {
    currentMarket?: Market;
    markets: Market[];
    tickers: { [pair: string]: Ticker };
    onChangeMarket: (marketId: string) => void;
}

export const Trading: React.FC<Props> = ({ currentMarket, markets, tickers, onChangeMarket }) => {
    const currentTicker = currentMarket ? tickers[currentMarket.id] : undefined;

    return (
        <main className="min-h-screen bg-gray-900 px-4 py-4 text-white md:px-6">
            <div className="mx-auto flex w-full max-w-screen-2xl flex-col gap-4">
                <Card className="p-4">
                    <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                        <div className="flex items-center gap-4">
                            <h1 className="text-xl font-semibold">Trading Terminal</h1>
                            <select
                                value={currentMarket ? currentMarket.id : ''}
                                onChange={e => onChangeMarket(e.target.value)}
                                className="rounded-lg border border-white border-opacity-20 bg-white bg-opacity-5 px-3 py-2 text-sm text-white outline-none"
                            >
                                {markets.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
                            </select>
                        </div>
                        <div className="flex items-center gap-4 text-sm">
                            <span className="text-slate-400">Last:</span>
                            <span className="font-semibold">{currentTicker ? currentTicker.last : '0.00'}</span>
                            <span className={currentTicker && currentTicker.price_change_percent.includes('-') ? 'text-rose-400' : 'text-emerald-400'}>
                                {currentTicker ? currentTicker.price_change_percent : '+0.00%'}
                            </span>
                            <Link to="/markets"><Button className="px-3 py-2 text-xs" variant="ghost">All Markets</Button></Link>
                        </div>
                    </div>
                </Card>

                <div className="grid grid-cols-1 gap-4 xl:grid-cols-5">
                    <div className="order-1 xl:col-span-3">
                        <Card className="h-96 p-2">
                            <TradingChart />
                        </Card>
                    </div>

                    <div className="order-2 flex flex-col gap-4 xl:col-span-2">
                        <Card className="h-72 overflow-hidden p-2">
                            <OrderBook size={3} forceLarge={true} />
                        </Card>
                        <Card className="h-64 overflow-hidden p-2">
                            <MarketDepthsComponent />
                        </Card>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-4 xl:grid-cols-5">
                    <div className="xl:col-span-2">
                        <Card className="overflow-hidden p-2">
                            <OrderComponent size={3} />
                        </Card>
                    </div>
                    <div className="xl:col-span-3">
                        <Card className="flex h-28 items-center justify-center p-4 text-slate-300">
                            Quick actions: 25% / 50% / 75% / 100% sizing integrated in order panel.
                        </Card>
                    </div>
                </div>
            </div>
        </main>
    );
};
