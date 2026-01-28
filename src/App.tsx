package src;

import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { appRoutes } from './routes';

const App: React.FC = () => {
    return (
        <BrowserRouter>
            {appRoutes}
        </BrowserRouter>
    );
};

export default App;