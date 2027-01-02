// External libraries
import { useContext, useEffect, useCallback, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import { DomEvent } from 'leaflet';
import { AnimatePresence } from 'motion/react';
// Side effects
import 'leaflet/dist/leaflet.css';
// Local components
import AddButton from './AddButton';
import PlacementOverlay from './PlacementOverlay';
import { PianoPanel } from './PianoPanel';
import { CancelButton } from './CancelButton';
import PianoPopup from './PianoPopup';
// Context
import { ThemeContext } from './context/ThemeContext';
// Types
import type { PianoDetail } from '../types/piano';

interface MapCenterProps {
  position: [number, number] | null;
  setPosition: React.Dispatch<React.SetStateAction<[number, number] | null>>;
  pianos: PianoDetail[];
  selectedPiano: PianoDetail | null;
  onSelectPiano: React.Dispatch<React.SetStateAction<PianoDetail | null>>;
  onUpdatePiano: (updated: PianoDetail) => void;
  isPlacing: boolean;
  setIsPlacing: React.Dispatch<React.SetStateAction<boolean>>;
  confirmPlacement: (center: [number, number]) => void;
}

export function MapCenter({
  position,
  setPosition,
  pianos,
  selectedPiano,
  onSelectPiano,
  isPlacing,
  setIsPlacing,
  confirmPlacement,
}: MapCenterProps) {
  const [isOpen, setIsOpen] = useState(false);
  const { isLight } = useContext(ThemeContext);

  // Disable map scrolling and dragging when hovering piano panel
  const panelRef = useCallback((el: HTMLDivElement | null) => {
    if (!el) return;

    DomEvent.disableScrollPropagation(el);
    DomEvent.disableClickPropagation(el);
  }, []);

  // Render map centerd on user's current location
  useEffect(() => {
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const { latitude, longitude } = pos.coords;
          setPosition([latitude, longitude]);
        },
        (err) => {
          console.error('Error fetching geolocation:', err);
          console.error('Defaulting to Seattle');
          setPosition([47.6061, -122.3328]); // Default to Seattle
        }, {
          timeout: 3000,
          maximumAge: 60000, // Update user location every minute
          enableHighAccuracy: false
        }
      );
    } else {
      console.log('Geolocation not available, defaulting to Seattle');
      setPosition([47.6061, -122.3328]); // Default to Seattle
    }
  }, []);

  return (
    <div className='h-full w-full relative z-0'>


      {position ? (
        <MapContainer
          center={position}
          zoom={13}
          className='relative h-full w-full'
        >
          {/* Add Piano marker button */}
          {isPlacing ? (
            <CancelButton
              onCancel={() => setIsPlacing((prev) => !prev)}
              className='absolute bottom-6 right-6 z-1000 w-14'/>
          ) : (
            !isOpen && (
            <AddButton
              isPlacing={isPlacing}
              onTogglePlacement={() => setIsPlacing((prev) => !prev)}/>
            )
          )}

          {/* Crosshairs when placing a piano marker */}
          {isPlacing && (
            <PlacementOverlay
              onCancel={() => setIsPlacing(false)}
              onConfirm={confirmPlacement}
            />
          )}
          <ResizeOnPlacement isPlacing={isPlacing} />

          {/* Actual Leaflet map tiles */}
          <TileLayer
            url={
              isLight
                ? 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'
                : `https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png`
            }
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          />

          {/* Piano markers rendered dynamically */}
          {pianos.map((piano) => (
            <Marker key={piano.id} position={piano.location}>
              <Popup
                autoClose={false}
                closeOnClick={false}
                eventHandlers={{
                  remove: () => {
                    setIsOpen(false);
                    onSelectPiano(null); // no piano currently selected
                  },
                }}
              >
                <div
                  className=''>
                  <PianoPopup piano={piano} />
                  <button
                    className='block w-1/2 mx-auto bg-blue-500 text-white font-medium py-2 rounded hover:bg-blue-600 transition'
                    onClick={() => {
                      setIsOpen(true);
                      onSelectPiano(piano);
                    }}
                  >
                    View
                  </button>
                </div>
              </Popup>
            </Marker>
          ))}

          {/* Piano side panel */}
          <AnimatePresence>
            { selectedPiano && (
              <PianoPanel
                ref={panelRef}
                isOpen={isOpen}
                onClose={() => {
                  setIsOpen(false);
                  onSelectPiano(null);
                }}
                isLight={isLight}
                piano={selectedPiano}
                initial={{ x: 410 }}
                animate={{ x: 60 }}
                exit={{ x: 410 }}
                transition={{
                  type: 'tween',
                  duration: 1.0,
                  delay: 0,
                  ease: 'anticipate',
                }}
              />
            )}
          </AnimatePresence>
        </MapContainer>
      ) : (
        <p className='text-center mt-10'>Fetching location...</p>
      )}
    </div>
  );
}

function ResizeOnPlacement({ isPlacing }: { isPlacing: boolean }) {
  const map = useMap();

  useEffect(() => {
    setTimeout(() => {
      map.invalidateSize();
    }, 50);
  }, [isPlacing]);

  return null;
}
