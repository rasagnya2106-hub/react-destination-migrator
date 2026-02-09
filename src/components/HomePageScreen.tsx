package components;

import React from 'react';
import { BrowserRouter as Router, Route, Switch, Link } from 'react-router-dom';
import { useTheme } from '@mui/material/styles';
import MyNotes from './MyNotes';
import UserInfoScreen from './UserInfoScreen';
import DocumentsScreen from './DocumentsScreen';

interface User {
    id: string;
    name: string;
}

const HomePageScreen: React.FC<{ user: User }> = ({ user }) => {
    const theme = useTheme();

    return (
        <Router>
            <div style={{ backgroundColor: theme.palette.background.default }}>
                <h1>Firebase Todo App</h1>
                <nav>
                    <Link to="/mynotes" style={{ color: theme.palette.primary.main }}>My Notes</Link>
                    <Link to="/userinfo" style={{ color: theme.palette.primary.main }}>User Info</Link>
                    <Link to="/documents" style={{ color: theme.palette.primary.main }}>Documents</Link>
                </nav>
                <Switch>
                    <Route path="/mynotes" component={MyNotes} />
                    <Route path="/userinfo" component={UserInfoScreen} />
                    <Route path="/documents" component={DocumentsScreen} />
                </Switch>
            </div>
        </Router>
    );
};

export default HomePageScreen;