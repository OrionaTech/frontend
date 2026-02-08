import * as React from 'react';
import { connect, MapDispatchToPropsFunction } from 'react-redux';
import { RouteProps } from 'react-router-dom';
import { compose } from 'redux';
import { Landing } from '../../components/Landing';
import { toggleColorTheme } from '../../helpers';
import { RootState, selectCurrentColorTheme, selectMarketTickers } from '../../modules';
import { Market, marketsFetch, marketsTickersFetch, selectMarkets } from '../../modules/public/markets';

interface ReduxProps {
    colorTheme: string;
    markets: Market[];
    tickers: ReturnType<typeof selectMarketTickers>;
}

interface DispatchProps {
    marketsFetch: typeof marketsFetch;
    marketsTickersFetch: typeof marketsTickersFetch;
}

type Props = ReduxProps & DispatchProps & RouteProps;

class LandingScreenComponent extends React.Component<Props> {
    public componentDidMount() {
        if (this.props.colorTheme === 'light') {
            toggleColorTheme('dark');
        }

        if (!this.props.markets.length) {
            this.props.marketsFetch();
        }

        if (!Object.keys(this.props.tickers).length) {
            this.props.marketsTickersFetch();
        }
    }

    public render() {
        return <Landing markets={this.props.markets} tickers={this.props.tickers} />;
    }
}

const mapStateToProps = (state: RootState): ReduxProps => ({
    colorTheme: selectCurrentColorTheme(state),
    markets: selectMarkets(state),
    tickers: selectMarketTickers(state),
});

const mapDispatchToProps: MapDispatchToPropsFunction<DispatchProps, {}> = dispatch => ({
    marketsFetch: () => dispatch(marketsFetch()),
    marketsTickersFetch: () => dispatch(marketsTickersFetch()),
});

export const LandingScreen = compose(
    connect(mapStateToProps, mapDispatchToProps),
)(LandingScreenComponent) as any;
