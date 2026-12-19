import React from 'react';
import {createRoot} from 'react-dom/client';
import {Portfolio} from './view.js';
import {initInteractions} from './interactions.js';
import './styles.css';
function App(){ React.useEffect(()=>initInteractions(),[]); return Portfolio(React.createElement); }
createRoot(document.getElementById('root')).render(React.createElement(App));
