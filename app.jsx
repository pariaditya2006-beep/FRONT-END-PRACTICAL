const { createContext } = require('react');
import React from 'react';
export const ThemeContext=createContext('light');
<ThemeContext.Provider value='dark'>
    <App/>
</ThemeContext.Provider>
import {useContext} from 'react';
const theme = useContext(ThemeContext);

createContext();