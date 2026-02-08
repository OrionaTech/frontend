import * as React from 'react';
import { connect, MapDispatchToPropsFunction, MapStateToProps } from 'react-redux';
import { RouteComponentProps, withRouter } from 'react-router-dom';
import { compose } from 'redux';
import { Trading } from '../../components/Trading';
import { getUrlPart, setDocumentTitle } from '../../helpers';
import {
    RootState,
    selectCurrentMarket,
    selectMarketTickers,
    setCurrentMarket,
} from '../../modules';
import { Market, marketsFetch, selectMarkets } from '../../modules/public/markets';
import { depthFetch } from '../../modules/public/orderBook';

interface ReduxProps {
    currentMarket?: Market;
    markets: Market[];
    tickers: ReturnType<typeof selectMarketTickers>;
}

interface DispatchProps {
    marketsFetch: typeof marketsFetch;
    depthFetch: typeof depthFetch;
    setCurrentMarket: typeof setCurrentMarket;
}

type Props = ReduxProps & DispatchProps & RouteComponentProps;

class TradingScreenComponent extends React.Component<Props> {
    public componentDidMount() {
        setDocumentTitle('Trading');

        if (!this.props.markets.length) {
            this.props.marketsFetch();
        }

        if (this.props.currentMarket) {
            this.props.depthFetch(this.props.currentMarket);
        }
    }

    public componentDidUpdate(prevProps: Props) {
        if (prevProps.markets.length !== this.props.markets.length && this.props.markets.length) {
            this.syncMarketFromUrl(this.props.markets);
        }

        if (this.props.currentMarket && prevProps.currentMarket !== this.props.currentMarket) {
            this.props.depthFetch(this.props.currentMarket);
        }
    }

    public render() {
        return (
            <Trading
                currentMarket={this.props.currentMarket}
                markets={this.props.markets}
                tickers={this.props.tickers}
                onChangeMarket={this.handleChangeMarket}
            />
        );
    }

    private syncMarketFromUrl = (markets: Market[]) => {
        const urlMarket = getUrlPart(2, window.location.pathname);
        const marketFromUrl = markets.find(item => item.id === urlMarket);

        if (marketFromUrl) {
            this.props.setCurrentMarket(marketFromUrl);
            return;
        }

        if (!this.props.currentMarket && markets[0]) {
            this.props.setCurrentMarket(markets[0]);
        }
    };

    private handleChangeMarket = (marketId: string) => {
        const market = this.props.markets.find(m => m.id === marketId);

        if (market) {
            this.props.setCurrentMarket(market);
            this.props.history.replace(`/trading/${market.id}`);
        }
    };
}

const mapStateToProps: MapStateToProps<ReduxProps, {}, RootState> = state => ({
    currentMarket: selectCurrentMarket(state),
    markets: selectMarkets(state),
    tickers: selectMarketTickers(state),
});

const mapDispatchToProps: MapDispatchToPropsFunction<DispatchProps, {}> = dispatch => ({
    marketsFetch: () => dispatch(marketsFetch()),
    depthFetch: payload => dispatch(depthFetch(payload)),
    setCurrentMarket: payload => dispatch(setCurrentMarket(payload)),
});

export const TradingScreen = compose(
    withRouter,
    connect(mapStateToProps, mapDispatchToProps),
)(TradingScreenComponent) as React.ComponentClass;
