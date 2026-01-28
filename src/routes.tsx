package src

import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import FlutterWindow from './components/FlutterWindow';

const Routes = () => {
    return (
        <Router>
            <Switch>
                <Route path="/flutter" component={FlutterWindow} />
                {/* Future routes can be added here */}
            </Switch>
        </Router>
    );
};

export default Routes;