import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
/* eslint-disable react-refresh/only-export-components */
import './index.css';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { context, requestExpandedMode } from '@devvit/web/client';
const Splash = () => _jsx("main", { className: "splash", children: _jsxs("section", { className: "splash-card", children: [_jsxs("div", { className: "brand", children: [_jsxs("div", { className: "mark", children: [_jsx("span", {}), _jsx("span", {}), _jsx("span", {}), _jsx("span", {})] }), _jsx("span", { className: "wordmark", children: "TRACE" })] }), _jsx("p", { className: "eyebrow", style: { marginTop: 32 }, children: "THE HIDDEN PATTERN" }), _jsx("h1", { children: "Four tiles. One rule." }), _jsx("p", { children: "Twenty-five shapes. Two hints. Five attempts. Find the signal hiding in today's grid." }), _jsx("button", { className: "button primary", onClick: (event) => requestExpandedMode(event.nativeEvent, 'game'), children: "Enter today's trace" }), _jsxs("p", { className: "eyebrow", style: { marginTop: 30 }, children: ["Logged in as ", context.username ?? 'Reddit player'] })] }) });
createRoot(document.getElementById('root')).render(_jsx(StrictMode, { children: _jsx(Splash, {}) }));
//# sourceMappingURL=splash.js.map