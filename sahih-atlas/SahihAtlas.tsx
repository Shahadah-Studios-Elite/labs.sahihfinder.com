import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Compass,
  MapPin,
  BookOpen
} from 'lucide-react';
import { ATLAS_DATA } from './data';

export default function SahihAtlas() {
  const [epochIdx, setEpochIdx] = useState<number>(0);
  const [eventIdx, setEventIdx] = useState<number>(0);

  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const layerGroupRef = useRef<L.LayerGroup | null>(null);

  const currentEpoch = ATLAS_DATA[epochIdx];
  const currentEvent = currentEpoch.events[eventIdx];

  // Initialize Leaflet Map once
  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    const map = L.map(mapContainerRef.current, { zoomControl: true }).setView(
      [24.4672, 39.6111],
      5
    );

    L.tileLayer('https://openstreetmap.org{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 18
    }).addTo(map);

    layerGroupRef.current = L.layerGroup().addTo(map);
    mapInstanceRef.current = map;

    // Ensure tiles calculate container dimensions accurately
    setTimeout(() => {
      map.invalidateSize();
    }, 100);

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  // Update Markers & Polylines whenever Epoch or Event changes
  useEffect(() => {
    const map = mapInstanceRef.current;
    const layerGroup = layerGroupRef.current;
    if (!map || !layerGroup) return;

    layerGroup.clearLayers();

    const coordsList = currentEpoch.events.map((ev) => ev.coords);
    L.polyline(coordsList, {
      color: '#10b981',
      weight: 2.5,
      opacity: 0.7,
      dashArray: '6, 6'
    }).addTo(layerGroup);

    currentEpoch.events.forEach((ev, idx) => {
      const isSelected = idx === eventIdx;
      const marker = L.circleMarker(ev.coords, {
        radius: isSelected ? 10 : 6,
        fillColor: isSelected ? '#10b981' : '#1e293b',
        color: isSelected ? '#ecfdf5' : '#94a3b8',
        weight: 2,
        fillOpacity: 0.95
      }).addTo(layerGroup);

      marker.bindPopup(
        `<div style="color:#0f172a"><strong>${ev.location}</strong><br/><span style="font-size:11px">${ev.title}</span></div>`
      );

      marker.on('click', () => {
        setEventIdx(idx);
      });

      if (isSelected) {
        marker.openPopup();
      }
    });

    map.flyTo(currentEvent.coords, 6, { duration: 1.0 });
  }, [epochIdx, eventIdx, currentEpoch, currentEvent]);

  const handleSelectEpoch = (idx: number) => {
    setEpochIdx(idx);
    setEventIdx(0);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-950/90 backdrop-blur sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <a
              href="../"
              className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-emerald-400 border border-slate-800 px-2.5 py-1.5 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Labs
            </a>
            <div className="flex items-center gap-2">
              <Compass className="w-5 h-5 text-emerald-400" />
              <h1 className="font-bold text-lg tracking-tight">
                Sahih<span className="text-emerald-400">Atlas</span>
              </h1>
              <span className="text-[11px] font-mono uppercase px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                Beta
              </span>
            </div>
          </div>
          <span className="text-xs text-slate-400 hidden sm:inline">
            Interactive Geography & Timeline of Authenticated Hadith
          </span>
        </div>
      </header>

      {/* Epoch Selector */}
      <div className="border-b border-slate-800 bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-2.5 overflow-x-auto">
          {ATLAS_DATA.map((ep, idx) => (
            <button
              key={ep.id}
              onClick={() => handleSelectEpoch(idx)}
              className={`shrink-0 px-4 py-2 rounded-xl border text-left transition-all ${
                idx === epochIdx
                  ? 'bg-emerald-500/15 border-emerald-500 text-white'
                  : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700'
              }`}
            >
              <div className="text-[10px] font-mono text-emerald-400">
                EPOCH {ep.number} • {ep.arabic}
              </div>
              <div className="text-xs font-semibold mt-0.5">{ep.title}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Main Split Workspace */}
      <main className="flex-1 max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-4 p-4">
        {/* Map Box */}
        <div className="lg:col-span-7 flex flex-col rounded-2xl border border-slate-800 overflow-hidden bg-slate-900/40 min-h-[420px]">
          <div className="px-4 py-2.5 border-b border-slate-800 flex items-center justify-between text-xs text-slate-400">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-emerald-400" />
              {currentEvent.location}
            </span>
            <span className="font-mono text-emerald-400">{currentEvent.year}</span>
          </div>
          <div ref={mapContainerRef} className="flex-1 w-full z-10 min-h-[380px]" />
        </div>

        {/* Hadith Detail Reader */}
        <div className="lg:col-span-5 rounded-2xl border border-slate-800 bg-slate-900/50 p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="text-xs font-mono px-2.5 py-1 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                {currentEvent.location}
              </span>
              <span className="text-xs font-mono text-slate-400">{currentEvent.year}</span>
            </div>

            <h2 className="text-xl font-bold text-white leading-snug">{currentEvent.title}</h2>
            <p className="text-xs text-emerald-400 font-medium mt-1 flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5" />
              {currentEvent.source}
            </p>

            <div
              className="mt-4 p-3.5 rounded-xl bg-slate-950/90 border border-slate-800/90 text-right"
              dir="rtl"
            >
              <p className="text-lg leading-loose text-emerald-200 font-serif">
                {currentEvent.arabicText}
              </p>
            </div>

            <blockquote className="mt-4 pl-3 border-l-2 border-emerald-500 text-sm text-slate-200 italic leading-relaxed">
              "{currentEvent.translation}"
            </blockquote>

            <div className="mt-4 pt-3 border-t border-slate-800/80 space-y-2 text-xs">
              <div>
                <span className="text-slate-500">Narrator / Compiler:</span>
                <span className="text-slate-300 font-medium ml-1">{currentEvent.narrator}</span>
              </div>
              <p className="text-slate-400 leading-relaxed">{currentEvent.context}</p>
            </div>
          </div>

          {/* Step Controls */}
          <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between">
            <button
              disabled={eventIdx === 0}
              onClick={() => setEventIdx((prev) => Math.max(0, prev - 1))}
              className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium disabled:opacity-40 transition-colors"
            >
              <ChevronLeft className="w-3.5 h-3.5" /> Previous
            </button>
            <span className="text-xs font-mono text-slate-400">
              {eventIdx + 1} / {currentEpoch.events.length}
            </span>
            <button
              disabled={eventIdx === currentEpoch.events.length - 1}
              onClick={() =>
                setEventIdx((prev) => Math.min(currentEpoch.events.length - 1, prev + 1))
              }
              className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-xs disabled:opacity-40 transition-colors"
            >
              Next <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </main>

      {/* Bottom Timeline Scrubber */}
      <footer className="border-t border-slate-800 bg-slate-950 py-4 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
            <span>Timeline Nodes ({currentEpoch.span})</span>
            <span className="text-emerald-400 font-mono">Click any node to fly to location</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {currentEpoch.events.map((ev, idx) => (
              <button
                key={ev.title}
                onClick={() => setEventIdx(idx)}
                className={`p-2.5 rounded-xl border text-left transition-all ${
                  idx === eventIdx
                    ? 'bg-emerald-500/10 border-emerald-500/50 text-white'
                    : 'bg-slate-900/40 border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                <div className="text-[11px] font-mono text-emerald-400">
                  {ev.year} • {ev.location}
                </div>
{ev.title}

))}




);
}
