import './index.css';

import App from './App.tsx';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux'
import { storeRedux } from './store/store.ts';

createRoot(document.getElementById('root')!).render(
    <Provider store={storeRedux}>
        <App />
    </Provider>
);
