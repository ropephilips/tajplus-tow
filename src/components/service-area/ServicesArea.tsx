'use client';

import React, { useState, useRef, useCallback } from 'react';
import {
  Phone,
  MapPin,
  Clock,
  CheckCircle2,
  X,
  ChevronUp,
  Truck,
  ShieldCheck,
  Navigation,
} from 'lucide-react';

// ============================================================================
// TYPES & INTERFACES
// ============================================================================

export type ServiceAreaId =
  | 'gta'
  | 'ontario'
  | 'toronto'
  | 'mississauga'
  | 'brampton'
  | 'markham'
  | 'vaughan'
  | 'richmond-hill'
  | 'surrounding-toronto';

export interface ServiceAreaPin {
  readonly id: ServiceAreaId;
  readonly label: string;
  readonly subLabel?: string;
  readonly x: number; // Percentage (0-100) on the SVG map
  readonly y: number; // Percentage (0-100) on the SVG map
  // readonly eta: string;
  // readonly trucksActive: number;
  readonly highways: readonly string[];
  readonly neighborhoods: readonly string[];
  readonly description: string;
  readonly isHub?: boolean;
}

export interface MapViewport {
  readonly zoom: number;
  readonly panX: number;
  readonly panY: number;
}

export interface DispatchFormState {
  readonly isOpen: boolean;
  readonly areaName: string;
  readonly phone: string;
  readonly vehicle: string;
  readonly location: string;
  readonly submitted: boolean;
}

// ============================================================================
// DATA CONSTANTS
// ============================================================================

export const GTA_SERVICE_AREAS: readonly ServiceAreaPin[] = [
  {
    id: 'ontario',
    label: 'Ontario',
    subLabel: 'Southern Ontario Corridor',
    x: 24,
    y: 34,
    highways: ['Hwy 401', 'Hwy 400', 'QEW', 'Hwy 403'],
    neighborhoods: ['Hamilton', 'Oshawa', 'Oakville', 'Burlington', 'Barrie'],
    description:
      'Long-distance flatbed transport and regional roadside recovery across Southern Ontario corridors.',
  },
  {
    id: 'vaughan',
    label: 'Vaughan',
    x: 45,
    y: 41,
    // eta: '12–18 mins',
    // trucksActive: 5,
    highways: ['Hwy 400', 'Hwy 407 ETR', 'Hwy 7'],
    neighborhoods: ['Woodbridge', 'Maple', 'Concord', 'Kleinburg', 'Thornhill'],
    description:
      '24/7 rapid response near Vaughan Metropolitan Centre, Hwy 400 industrial parks, and Highway 7.',
  },
  {
    id: 'richmond-hill',
    label: 'Richmond Hill',
    x: 56,
    y: 36,
    // eta: '14–20 mins',
    // trucksActive: 4,
    highways: ['Hwy 404', 'Hwy 407 ETR', 'Yonge St'],
    neighborhoods: ['Oak Ridges', 'Bayview Hill', 'Langstaff', 'Mill Pond'],
    description:
      'Dedicated flatbed and wheel-lift coverage along Yonge Street, Bayview Avenue, and Hwy 404.',
  },
  {
    id: 'markham',
    label: 'Markham',
    x: 68,
    y: 44,
    // eta: '15–22 mins',
    // trucksActive: 5,
    highways: ['Hwy 404', 'Hwy 407 ETR', 'Hwy 7'],
    neighborhoods: ['Unionville', 'Cornell', 'Milliken', 'Buttonville', 'Thornhill'],
    description:
      'Fast dispatch across Markham tech corridors, Highway 7, and residential communities.',
  },
  {
    id: 'brampton',
    label: 'Brampton',
    x: 31,
    y: 51,
    // eta: '12–18 mins',
    // trucksActive: 6,
    highways: ['Hwy 410', 'Hwy 407 ETR', 'Hwy 401'],
    neighborhoods: ['Bramalea', 'Heart Lake', 'Mount Pleasant', 'Springdale'],
    description:
      'Round-the-clock heavy and light-duty towing serving Hwy 410, Queen Street, and Airport Road.',
  },
  {
    id: 'mississauga',
    label: 'Mississauga',
    x: 35,
    y: 66,
    // eta: '10–16 mins',
    // trucksActive: 7,
    highways: ['Hwy 401', 'Hwy 403', 'QEW', 'Hwy 427'],
    neighborhoods: ['Port Credit', 'Square One', 'Meadowvale', 'Streetsville', 'Malton'],
    description:
      'Immediate dispatch near Pearson Airport (YYZ), QEW, Hwy 403, and Mississauga City Centre.',
  },
  {
    id: 'toronto',
    label: 'Toronto',
    subLabel: 'Downtown & Central Core',
    x: 53,
    y: 61,
    // eta: '10–15 mins',
    // trucksActive: 9,
    highways: ['Gardiner Expy', 'DVP', 'Hwy 401', 'Allen Rd'],
    neighborhoods: ['Downtown Core', 'Midtown', 'Yorkville', 'Liberty Village', 'The Beaches'],
    description:
      'Low-clearance underground parking extraction and 24/7 emergency highway towing across Toronto.',
    isHub: true,
  },
  {
    id: 'surrounding-toronto',
    label: 'Surrounding Areas',
    subLabel: 'Within Toronto',
    x: 64,
    y: 56,
    // eta: '12–18 mins',
    // trucksActive: 6,
    highways: ['Hwy 401', 'DVP', 'Hwy 427', 'Hwy 400'],
    neighborhoods: ['North York', 'Scarborough', 'Etobicoke', 'East York', 'York'],
    description:
      'Full borough coverage across North York, Scarborough, Etobicoke, and East York.',
  },
  {
    id: 'gta',
    label: 'Greater Toronto Area (GTA)',
    subLabel: 'Full Regional Network',
    x: 49,
    y: 78,
    // eta: '15–25 mins',
    // trucksActive: 24,
    highways: ['Hwy 401', 'Hwy 407', 'Hwy 400', 'Hwy 404', 'QEW'],
    neighborhoods: ['Toronto', 'Peel Region', 'York Region', 'Durham Region', 'Halton Region'],
    description:
      'Unified GPS-routed fleet covering all municipalities across the Greater Toronto Area.',
  },
];

const ONTARIO_MAP_PATHS = {
  mainland:
    'M 40,210 L 95,165 L 155,140 L 210,115 L 265,70 L 330,45 L 415,40 L 505,55 L 590,45 L 675,65 L 745,105 L 775,160 L 735,215 L 660,235 L 580,260 L 505,295 L 440,340 L 385,375 L 330,360 L 295,315 L 255,295 L 215,320 L 165,345 L 115,320 L 70,275 Z',
  gtaBoundary:
    'M 235,175 L 330,130 L 455,125 L 565,145 L 620,205 L 555,255 L 445,285 L 345,305 L 275,260 Z',
  lakeOntario:
    'M 340,375 Q 445,335 535,290 T 745,220 L 785,295 L 745,395 L 365,395 Z',
} as const;

const DISPATCH_PHONE_HREF = 'tel:+14165550199';

// ============================================================================
// CUSTOM HOOK: MAP VIEWPORT (ZOOM & PAN)
// ============================================================================

function useMapViewport(minZoom = 0.85, maxZoom = 1.65) {
  const [viewport, setViewport] = useState<MapViewport>({
    zoom: 1,
    panX: 0,
    panY: 0,
  });
  const [isDragging, setIsDragging] = useState(false);
  const dragOriginRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  const zoomIn = useCallback(() => {
    setViewport((prev) => ({
      ...prev,
      zoom: Math.min(maxZoom, Number((prev.zoom + 0.15).toFixed(2))),
    }));
  }, [maxZoom]);

  const zoomOut = useCallback(() => {
    setViewport((prev) => ({
      ...prev,
      zoom: Math.max(minZoom, Number((prev.zoom - 0.15).toFixed(2))),
    }));
  }, [minZoom]);

  const resetViewport = useCallback(() => {
    setViewport({ zoom: 1, panX: 0, panY: 0 });
  }, []);

  const handlePointerDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if ((e.target as HTMLElement).closest('button')) return;
      setIsDragging(true);
      dragOriginRef.current = {
        x: e.clientX - viewport.panX,
        y: e.clientY - viewport.panY,
      };
    },
    [viewport.panX, viewport.panY]
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (!isDragging) return;
      const nextX = Math.max(-140, Math.min(140, e.clientX - dragOriginRef.current.x));
      const nextY = Math.max(-100, Math.min(100, e.clientY - dragOriginRef.current.y));
      setViewport((prev) => ({ ...prev, panX: nextX, panY: nextY }));
    },
    [isDragging]
  );

  const handlePointerUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  return {
    viewport,
    isDragging,
    zoomIn,
    zoomOut,
    resetViewport,
    handlePointerDown,
    handlePointerMove,
    handlePointerUp,
  };
}

// ============================================================================
// SUBCOMPONENTS
// ============================================================================

const CoverageSubBanner: React.FC = () => (
  <div className="relative overflow-hidden bg-[#262626] text-white">
    <div
      className="absolute inset-0 opacity-20"
      style={{
        backgroundImage:
          'repeating-linear-gradient(90deg, rgba(255,255,255,0.06) 0px, rgba(255,255,255,0.06) 1px, transparent 1px, transparent 140px)',
      }}
    />
    <div className="relative mx-auto flex max-w-6xl flex-col items-start justify-between gap-2 px-4 py-4 sm:flex-row sm:items-center sm:px-6">
      <div>
        <h1 className="text-sm font-serif font-bold tracking-wider text-[#FACC15] uppercase sm:text-base">
          Service Areas — Greater Toronto Area (GTA), Ontario
        </h1>
        <p className="text-xs text-neutral-300 font-mono">
          Select any pin on the map to view live dispatch ETAs, highways covered, and local towing units.
        </p>
      </div>
      <div className="flex items-center gap-2 text-xs font-mono font-medium text-neutral-200">
        <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
        <span>24/7 Live GPS Fleet Active Across Ontario</span>
      </div>
    </div>
  </div>
);

interface MapPinMarkerProps {
  area: ServiceAreaPin;
  isSelected: boolean;
  onSelect: (id: ServiceAreaId) => void;
}

const MapPinMarker: React.FC<MapPinMarkerProps> = ({ area, isSelected, onSelect }) => (
  <button
    type="button"
    onClick={() => onSelect(area.id)}
    style={{ left: `${area.x}%`, top: `${area.y}% `}}
    aria-pressed={isSelected}
    className="group absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer focus:outline-none"
  >
    <div className="flex flex-col items-center">
      <span className="relative flex items-center justify-center">
        {isSelected && (
          <span className="absolute h-7 w-7 animate-ping rounded-full bg-[#FACC15]/60" />
        )}
        <span
          className={`relative block h-4 w-4 rounded-full border-2 transition-all duration-200 sm:h-[18px] sm:w-[18px] ${
            isSelected
              ? 'scale-125 border-neutral-900 bg-[#FACC15] shadow-md'
              : 'border-white bg-[#A3A3A3] shadow-sm group-hover:scale-110 group-hover:bg-neutral-700'
          }`}
        />
      </span>

      <span
        className={`mt-1 whitespace-nowrap rounded px-1.5 py-0.5 text-xs font-extrabold tracking-tight transition-colors sm:text-sm ${
          isSelected
            ? 'bg-neutral-900 text-[#FACC15] shadow'
            : 'bg-white/85 text-neutral-900 group-hover:text-black'
        }`}
      >
        {area.label}
      </span>

      {area.subLabel && (
        <span className="mt-0.5 whitespace-nowrap font-mono rounded bg-white/80 px-1 text-[10px] font-semibold text-neutral-500">
          {area.subLabel}
        </span>
      )}
    </div>
  </button>
);

interface AreaDetailCardProps {
  area: ServiceAreaPin;
  onRequestTow: (areaLabel: string) => void;
}

const AreaDetailCard: React.FC<AreaDetailCardProps> = ({ area, onRequestTow }) => (
  <div className="mx-auto mt-4 max-w-4xl rounded-md border border-neutral-200 bg-white p-5 shadow-lg sm:p-6">
    <div className="flex flex-col justify-between gap-4 border-b border-neutral-100 pb-4 sm:flex-row sm:items-center">
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded bg-[#FACC15] px-2.5 py-0.5 text-[11px] font-extrabold tracking-wide text-neutral-950 uppercase">
            <MapPin className="h-3 w-3" />
            Active Service Zone
          </span>
          {area.isHub && (
            <span className="rounded bg-neutral-900 px-2 py-0.5 text-[11px] font-bold text-white uppercase">
              Primary Dispatch Hub
            </span>
          )}
        </div>
        <h2 className="mt-1.5 text-xl font-black text-neutral-900 sm:text-2xl">
          {area.label}
          {area.subLabel ? ` — ${area.subLabel}` : ', Ontario'}
        </h2>
        <p className="mt-1 text-sm font-mono text-neutral-600">{area.description}</p>
      </div>

      {/* <div className="flex shrink-0 flex-row gap-3 sm:flex-col sm:items-end">
        <div className="rounded bg-neutral-100 px-3 py-1.5 text-left sm:text-right">
          <div className="flex items-center gap-1 text-[11px] font-semibold text-neutral-500 uppercase">
            <Clock className="h-3 w-3 text-neutral-700" />
            Est. Arrival
          </div>
          <div className="text-base font-black text-neutral-900">{area.eta}</div>
        </div>
        <div className="rounded bg-neutral-100 px-3 py-1.5 text-left sm:text-right">
          <div className="flex items-center gap-1 text-[11px] font-semibold text-neutral-500 uppercase">
            <Truck className="h-3 w-3 text-neutral-700" />
            Trucks Nearby
          </div>
          <div className="text-base font-black text-emerald-700">
            {area.trucksActive} Units Online
          </div>
        </div>
      </div> */}
    </div>

    <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
      <div>
        <span className="text-[11px] font-bold tracking-wider text-neutral-400 uppercase">
          Major Highways &amp; Corridors
        </span>
        <div className="mt-1.5 flex flex-wrap gap-1.5">
          {area.highways.map((hwy) => (
            <span
              key={hwy}
              className="rounded border border-neutral-200 bg-neutral-50 px-2.5 py-1 text-xs font-bold text-neutral-800"
            >
              {hwy}
            </span>
          ))}
        </div>
      </div>

      <div>
        <span className="text-[11px] font-bold tracking-wider text-neutral-400 uppercase">
          Neighborhoods &amp; Communities
        </span>
        <div className="mt-1.5 flex flex-wrap gap-1.5">
          {area.neighborhoods.map((hood) => (
            <span
              key={hood}
              className="rounded bg-neutral-100 px-2.5 py-1 text-xs font-medium text-neutral-700"
            >
              {hood}
            </span>
          ))}
        </div>
      </div>
    </div>

    <div className="mt-5 flex flex-col gap-2.5 pt-2 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-2 text-xs text-neutral-500">
        <ShieldCheck className="h-4 w-4 text-emerald-600" />
        <span className="font-mono font-semibold">Flatbed, Wheel-Lift, Accident Recovery &amp; 24/7 Roadside Assistance</span>
      </div>
      <div className="flex items-center gap-2.5">
        <a
          href={DISPATCH_PHONE_HREF}
          className="inline-flex flex-1 items-center justify-center gap-2  bg-neutral-900 px-4 py-2.5 text-xs font-extrabold tracking-wider text-white uppercase transition hover:bg-neutral-800 sm:flex-initial"
        >
          <Phone className="h-3.5 w-3.5 text-[#FACC15]" />
          <span className="font-mono">Call Now</span>
        </a>
        <button
          type="button"
          onClick={() => onRequestTow(area.label)}
          className="inline-flex flex-1 items-center justify-center gap-2 bg-[#FACC15] px-4 py-2.5 text-xs font-extrabold tracking-wider text-neutral-950 uppercase transition hover:bg-yellow-300 sm:flex-initial"
        >
          <Navigation className="h-3.5 w-3.5" />
          <span className="font-mono">Request Tow Here</span>
        </button>
      </div>
    </div>
  </div>
);

interface InteractiveGtaMapProps {
  areas: readonly ServiceAreaPin[];
  selectedArea: ServiceAreaPin;
  onSelectArea: (id: ServiceAreaId) => void;
  onRequestTow: (areaLabel: string) => void;
}

const InteractiveGtaMap: React.FC<InteractiveGtaMapProps> = ({
  areas,
  selectedArea,
  onSelectArea,
  onRequestTow,
}) => {
  const {
    viewport,
    isDragging,
    zoomIn,
    zoomOut,
    resetViewport,
    handlePointerDown,
    handlePointerMove,
    handlePointerUp,
  } = useMapViewport();

  return (
    <section
      aria-label="Interactive Greater Toronto Area Service Map"
      className="relative w-full bg-white"
    >
      <div className="relative mx-auto max-w-6xl px-4 pt-6 pb-8 sm:px-6 sm:pt-10">
        {/* Stacked Dark Zoom Controls (Top-Left) */}
        <div className="absolute top-8 left-6 z-20 flex flex-col gap-1.5 sm:top-12 sm:left-8">
          <button
            type="button"
            onClick={zoomIn}
            aria-label="Zoom in map"
            className="flex h-8 w-8 items-center justify-center rounded-[4px] bg-[#262626] text-base font-bold text-white shadow transition hover:bg-black active:scale-95"
          >
            +
          </button>
          <button
            type="button"
            onClick={zoomOut}
            aria-label="Zoom out map"
            className="flex h-8 w-8 items-center justify-center rounded-[4px] bg-[#262626] text-base font-bold text-white shadow transition hover:bg-black active:scale-95"
          >
            −
          </button>
          {(viewport.zoom !== 1 || viewport.panX !== 0 || viewport.panY !== 0) && (
            <button
              type="button"
              onClick={resetViewport}
              title="Reset map view"
              className="mt-1 rounded-[4px] bg-neutral-200 px-1.5 py-1 text-[10px] font-bold text-neutral-700 shadow-sm transition hover:bg-neutral-300"
            >
              Reset
            </button>
          )}
        </div>

        {/* Interactive Pan/Zoom Canvas */}
        <div
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
          className={`relative h-[440px] w-full overflow-hidden rounded-lg bg-white select-none sm:h-[520px] ${
            isDragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
        >
          <div
            className="relative h-full w-full transition-transform duration-150 ease-out"
            style={{
              transform: `translate(${viewport.panX}px, ${viewport.panY}px) scale(${viewport.zoom})`,
              transformOrigin: 'center center',
            }}
          >
            {/* Minimalist Light-Gray Southern Ontario & GTA Silhouette */}
            <svg
              viewBox="0 0 800 420"
              className="h-full w-full"
              preserveAspectRatio="xMidYMid meet"
              aria-hidden="true"
            >
              <path
                d={ONTARIO_MAP_PATHS.mainland}
                fill="#EAEAEA"
                stroke="#DFDFDF"
                strokeWidth="1.5"
              />
              <path
                d={ONTARIO_MAP_PATHS.gtaBoundary}
                fill="#E0E0E0"
                stroke="#D4D4D4"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />
              <path d={ONTARIO_MAP_PATHS.lakeOntario} fill="#F7F7F7" />
              <text
                x="635"
                y="330"
                fill="#C4C4C4"
                fontSize="12"
                fontWeight="600"
                letterSpacing="3"
              >
                LAKE ONTARIO
              </text>
            </svg>

            {/* City & Regional Pins */}
            {areas.map((area) => (
              <MapPinMarker
                key={area.id}
                area={area}
                isSelected={selectedArea.id === area.id}
                onSelect={onSelectArea}
              />
            ))}
          </div>
        </div>

        {/* Selected Area Detail Panel */}
        <AreaDetailCard area={selectedArea} onRequestTow={onRequestTow} />
      </div>
    </section>
  );
};

interface ServiceAreaDirectoryProps {
  areas: readonly ServiceAreaPin[];
  selectedAreaId: ServiceAreaId;
  onSelectArea: (id: ServiceAreaId) => void;
}

const ServiceAreaDirectory: React.FC<ServiceAreaDirectoryProps> = ({
  areas,
  selectedAreaId,
  onSelectArea,
}) => {
  const handleCardSelect = (id: ServiceAreaId) => {
    onSelectArea(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section className="border-t border-neutral-200 bg-neutral-50 py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-extrabold tracking-widest text-neutral-500 uppercase">
              Complete Coverage Directory
            </span>
            <h2 className="mt-1 text-2xl font-black font-serif text-neutral-900">
              All GTA &amp; Ontario Service Locations
            </h2>
          </div>
          <p className="text-xs font-mono font-extrabold text-black">
            Click any municipality to highlight its dispatch zone on the map above.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {areas.map((area) => {
            const isSelected = area.id === selectedAreaId;
            return (
              <button
                key={area.id}
                type="button"
                onClick={() => handleCardSelect(area.id)}
                className={`flex flex-col justify-between rounded-md border p-4 text-left transition ${
                  isSelected
                    ? 'border-neutral-900 bg-white ring-2 ring-[#FACC15]'
                    : 'border-neutral-200 bg-white hover:border-neutral-400'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-base font-serif font-extrabold text-neutral-900">
                      {area.label}
                    </span>
                    {/* <span className="rounded bg-neutral-100 px-2 py-0.5 text-xs font-bold text-neutral-800">
                      {area.eta}
                    </span> */}
                  </div>
                  {area.subLabel && (
                    <span className="text-xs font-medium font-mono text-neutral-500">
                      {area.subLabel}
                    </span>
                  )}
                  <p className="mt-2 line-clamp-2 text-xs font-mono text-neutral-600">
                    {area.description}
                  </p>
                </div>

                <div className="mt-3 flex flex-wrap gap-1 border-t border-neutral-100 pt-2.5">
                  {area.highways.slice(0, 3).map((hwy) => (
                    <span
                      key={hwy}
                      className="rounded bg-neutral-100 px-1.5 py-0.5 text-[10px] font-bold text-neutral-700"
                    >
                      {hwy}
                    </span>
                  ))}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

interface DispatchModalProps {
  form: DispatchFormState;
  onChange: (updater: (prev: DispatchFormState) => DispatchFormState) => void;
  onClose: () => void;
}

const DispatchModal: React.FC<DispatchModalProps> = ({ form, onChange, onClose }) => {
  if (!form.isOpen) return null;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onChange((prev) => ({ ...prev, submitted: true }));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-[1px]">
      <div className="w-full max-w-md rounded-md bg-white p-6 shadow-2xl">
        <div className="flex items-center justify-between border-b border-neutral-200 pb-3">
          <h3 className="text-lg font-black text-neutral-900">
            TajplusTow Dispatch — {form.areaName}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dispatch modal"
            className="rounded p-1 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-800"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {form.submitted ? (
          <div className="py-6 text-center">
            <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
            <h4 className="mt-3 text-lg font-extrabold text-neutral-900">
              Dispatch Request Received
            </h4>
            <p className="mt-1 text-sm text-neutral-600">
              Our nearest {form.areaName} operator is reviewing your location and will call{' '}
              <span className="font-bold text-neutral-900">{form.phone}</span> within 2 minutes.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-5 w-full rounded bg-neutral-900 py-2.5 text-xs font-extrabold tracking-wider text-white uppercase"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-4 space-y-3.5">
            <div>
              <label className="block text-xs font-bold text-neutral-700 uppercase">
                Service Zone
              </label>
              <input
                type="text"
                readOnly
                value={`${form.areaName}, Ontario`}
                className="mt-1 w-full rounded border border-neutral-200 bg-neutral-100 px-3 py-2 text-sm font-semibold text-neutral-700"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-neutral-700 uppercase">
                Callback Phone Number *
              </label>
              <input
                type="tel"
                required
                placeholder="(416) 555-0142"
                value={form.phone}
                onChange={(e) => onChange((prev) => ({ ...prev, phone: e.target.value }))}
                className="mt-1 w-full rounded border border-neutral-300 px-3 py-2 text-sm focus:border-neutral-900 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-neutral-700 uppercase">
                Highway / Intersection / Address *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Hwy 401 Westbound near Yonge St"
                value={form.location}
                onChange={(e) => onChange((prev) => ({ ...prev, location: e.target.value }))}
                className="mt-1 w-full rounded border border-neutral-300 px-3 py-2 text-sm focus:border-neutral-900 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-neutral-700 uppercase">
                Vehicle Make &amp; Model
              </label>
              <input
                type="text"
                placeholder="e.g. 2022 Honda CR-V AWD"
                value={form.vehicle}
                onChange={(e) => onChange((prev) => ({ ...prev, vehicle: e.target.value }))}
                className="mt-1 w-full rounded border border-neutral-300 px-3 py-2 text-sm focus:border-neutral-900 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="mt-2 w-full rounded bg-[#FACC15] py-3 text-xs font-black tracking-wider text-neutral-950 uppercase transition hover:bg-yellow-300"
            >
              Send Nearest Tow Truck
            </button>
          </form>
        )}
      </div>
    </div>
  );
};


// ============================================================================
// MAIN PAGE COMPONENT: ServicesArea
// ============================================================================

export default function ServicesArea() {
  const [selectedAreaId, setSelectedAreaId] = useState<ServiceAreaId>('toronto');
  const [dispatchForm, setDispatchForm] = useState<DispatchFormState>({
    isOpen: false,
    areaName: 'Toronto',
    phone: '',
    vehicle: '',
    location: '',
    submitted: false,
  });

  const selectedArea =
    GTA_SERVICE_AREAS.find((area) => area.id === selectedAreaId) ?? GTA_SERVICE_AREAS[6];

  const handleOpenDispatch = useCallback((areaName: string) => {
    setDispatchForm({
      isOpen: true,
      areaName,
      phone: '',
      vehicle: '',
      location: '',
      submitted: false,
    });
  }, []);

  const handleCloseDispatch = useCallback(() => {
    setDispatchForm((prev) => ({ ...prev, isOpen: false }));
  }, []);

  return (
    <section id="service-area" className="min-h-screen bg-white font-sans text-neutral-900 antialiased">
      <CoverageSubBanner />

      <main>
        <InteractiveGtaMap
          areas={GTA_SERVICE_AREAS}
          selectedArea={selectedArea}
          onSelectArea={setSelectedAreaId}
          onRequestTow={handleOpenDispatch}
        />

        <ServiceAreaDirectory
          areas={GTA_SERVICE_AREAS}
          selectedAreaId={selectedAreaId}
          onSelectArea={setSelectedAreaId}
        />
      </main>

      {/* <ScrollToTopButton /> */}

      <DispatchModal
        form={dispatchForm}
        onChange={setDispatchForm}
        onClose={handleCloseDispatch}
      />
    </section>
  );
}