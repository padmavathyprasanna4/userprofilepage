// main.jsx
import React from 'react';
import ReactDOM from 'react-dom/client'; // Importing the new React 18 API
import './index.css'; // Optional global styles
import App from './App'; // Import the main App component

const root = ReactDOM.createRoot(document.getElementById('root')); // React 18's createRoot
root.render(<App />);
