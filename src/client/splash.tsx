/* eslint-disable react-refresh/only-export-components */
import './index.css';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { context, requestExpandedMode } from '@devvit/web/client';

const Splash = () => <main className="splash"><section className="splash-card"><div className="brand"><div className="mark"><span/><span/><span/><span/></div><span className="wordmark">TRACE</span></div><p className="eyebrow" style={{ marginTop: 32 }}>THE HIDDEN PATTERN</p><h1>Four tiles. One rule.</h1><p>Twenty-five shapes. Two hints. Five attempts. Find the signal hiding in today's grid.</p><button className="button primary" onClick={(event) => requestExpandedMode(event.nativeEvent, 'game')}>Enter today's trace</button><p className="eyebrow" style={{ marginTop: 30 }}>Logged in as {context.username ?? 'Reddit player'}</p></section></main>;
createRoot(document.getElementById('root')!).render(<StrictMode><Splash /></StrictMode>);
