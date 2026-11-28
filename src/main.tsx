import React from 'react';
import {createRoot} from 'react-dom/client';
import Storefront from './storefront';
import {enableLocalOrders} from './local-orders';
enableLocalOrders();
createRoot(document.getElementById('root')!).render(<Storefront/>);
