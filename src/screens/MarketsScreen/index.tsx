import * as React from 'react';
import { connect, MapDispatchToPropsFunction } from 'react-redux';
import { compose } from 'redux';
import { MarketsPremium } from '../../components/MarketsPremium';
import { RootState, selectMarketTickers } from '../../modules';
import { Market, marketsFetch, marketsTickersFetch, selectMarkets } from '../../modules/public/markets';

interface ReduxProps {
    markets: Market[];
    tickers: ReturnType<typeof selectMarketTickers>;
}

interface DispatchProps {
    marketsFetch: typeof marketsFetch;
    marketsTickersFetch: typeof marketsTickersFetch;
}

type Props = ReduxProps & DispatchProps;

class MarketsScreenComponent extends React.Component<Props> {
    public componentDidMount() {
        if (!this.props.markets.length) {
            this.props.marketsFetch();
        }

        if (!Object.keys(this.props.tickers).length) {
            this.props.marketsTickersFetch();
        }
    }

    public render() {
        return <MarketsPremium markets={this.props.markets} tickers={this.props.tickers} />;
    }
}

const mapStateToProps = (state: RootState): ReduxProps => ({
    markets: selectMarkets(state),
    tickers: selectMarketTickers(state),
});

const mapDispatchToProps: MapDispatchToPropsFunction<DispatchProps, {}> = dispatch => ({
    marketsFetch: () => dispatch(marketsFetch()),
    marketsTickersFetch: () => dispatch(marketsTickersFetch()),
});

export const MarketsScreen = compose(
    connect(mapStateToProps, mapDispatchToProps),
)(MarketsScreenComponent) as any;
