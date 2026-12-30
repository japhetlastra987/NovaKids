import cockpitBackdrop from '../assets/images/cockpit_backdrop_1798661255126.jpg';
import estrellitaMascot from '../assets/images/estrellita_mascot_1798661255930.jpg';
import cosmicTree from '../assets/images/cosmic_tree_1798661255730.jpg';
import stationFaith from '../assets/images/station_faith_1798661256400.jpg';
import stationMusic from '../assets/images/station_music_1798661257042.jpg';
import scienceCosmos from '../assets/images/science_cosmos_1798661257223.jpg';

/**
 * Bundled high-fidelity 3D holographic cockpit visual assets.
 * Imported statically via Vite so they stay cached cleanly offline inside the PWA.
 */
export const VISUAL_ASSETS = {
  cockpitBackdrop,
  estrellitaMascot,
  cosmicTree,
  stationFaith,
  stationMusic,
  scienceCosmos,
} as const;
