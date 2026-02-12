import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import RND from './pages/RND';
import RNDContact from './pages/RNDContact';
import ScrollToAnchor from './components/ScrollToAnchor'
import './i18n'; // Initialize i18n
import './index.css'

console.log("RND App Mounting...");
ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        <BrowserRouter>
            <ScrollToAnchor />
            <Routes>
                <Route path="/" element={<RND />} />
                <Route path="/contact" element={<RNDContact />} />
            </Routes>
        </BrowserRouter>
    </React.StrictMode>,
)
