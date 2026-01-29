package src;

import React, { useEffect } from 'react';
import { registerPlugins } from './plugins';

const App: React.FC = () => {
    useEffect(() => {
        registerPlugins();
    }, []);

    return (
        <div>
            <h1>Welcome to the Application</h1>
        </div>
    );
};

export default App;