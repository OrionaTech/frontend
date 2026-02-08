import * as React from 'react';
import { connect, MapDispatchToPropsFunction } from 'react-redux';
import { RouterProps } from 'react-router';
import { withRouter } from 'react-router-dom';
import { compose } from 'redux';
import { Header as PremiumHeader } from '../../components/Header';
import {
    RootState,
    selectConfigsLoading,
    selectMobileWalletUi,
    selectSidebarState,
    selectUserLoggedIn,
    setMobileWalletUi,
    toggleSidebar,
} from '../../modules';

interface ReduxProps {
    mobileWallet: string;
    sidebarOpened: boolean;
    configsLoading: boolean;
    isLoggedIn: boolean;
}

interface DispatchProps {
    setMobileWalletUi: typeof setMobileWalletUi;
    toggleSidebar: typeof toggleSidebar;
}

interface LocationProps extends RouterProps {
    location: {
        pathname: string;
    };
}

const noHeaderRoutes = ['/confirm', '/404', '/500'];

type Props = ReduxProps & DispatchProps & LocationProps;

class HeaderContainer extends React.Component<Props> {
    public render() {
        const { location, configsLoading, isLoggedIn, mobileWallet } = this.props;
        const shouldRenderHeader = !noHeaderRoutes.some(r => location.pathname.includes(r)) && location.pathname !== '/';

        if (!shouldRenderHeader || configsLoading) {
            return null;
        }

        return (
            <PremiumHeader
                isLoggedIn={isLoggedIn}
                pathname={location.pathname}
                mobileWallet={mobileWallet}
                onHamburgerClick={this.handleOpenSidebar}
            />
        );
    }

    private handleOpenSidebar = () => {
        this.props.toggleSidebar(!this.props.sidebarOpened);
        this.props.setMobileWalletUi('Menu');
    };
}

const mapStateToProps = (state: RootState): ReduxProps => ({
    mobileWallet: selectMobileWalletUi(state),
    sidebarOpened: selectSidebarState(state),
    configsLoading: selectConfigsLoading(state),
    isLoggedIn: selectUserLoggedIn(state),
});

const mapDispatchToProps: MapDispatchToPropsFunction<DispatchProps, {}> = dispatch => ({
    setMobileWalletUi: payload => dispatch(setMobileWalletUi(payload)),
    toggleSidebar: payload => dispatch(toggleSidebar(payload)),
});

export const Header = compose(
    withRouter,
    connect(mapStateToProps, mapDispatchToProps),
)(HeaderContainer) as React.ComponentClass;
