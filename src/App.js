import React from 'react';
import { Routes, Route } from 'react-router-dom';

import { Navigate } from './components/Navigate.jsx';
import { Home } from './pages/Home.jsx';
import { Cats } from './pages/Cats.jsx';
import { HuiHui } from './pages/Huihui.jsx';
import { Macchiato } from './pages/Macchiato.jsx';
import { HuaHua } from './pages/Huahua.jsx';
import { Chris } from './pages/Chris.jsx';

export function App() {
    return (
        <div>
            <Navigate />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/cats" element={<Cats />} />
                <Route path="/cats/huihui" element={<HuiHui />} />
                <Route path="/cats/macchiato" element={<Macchiato />} />
                <Route path="/cats/huahua" element={<HuaHua />} />
                <Route path="/cats/chris" element={<Chris />} />
            </Routes>
        </div>
    );
}