import React from 'react';
import ReactDOM from 'react-dom/client';
import 'leaflet/dist/leaflet.css';
import SahihAtlas from './SahihAtlas';
import '../src/index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <SahihAtlas />
  </React.StrictMode>
);
