package src

import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import FlutterWindow from './components/FlutterWindow';

const routes: Array<{ path: string; component: React.FC }> = [];

const AppRoutes: React.FC = () => {
    return (
        <Router>
            <Switch>
                <Route path="/flutter" component={FlutterWindow} />
            </Switch>
        </Router>
    );
};

export { routes, AppRoutes };