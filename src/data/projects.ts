import type { ImageMetadata } from 'astro';

// Real job-site photographs from one residential water damage mitigation project, taken from the
// client's web portfolio (NDB-Water-Mitigation-Web-Portfolio.pdf, Dec 2026). Areas and stage
// captions are the portfolio's own; only documented stages are shown, so no area claims a finished
// repair. `logo: true` marks photos where the uniform logo was added digitally for web use.
const files = import.meta.glob<{ default: ImageMetadata }>('../assets/images/projects/water-mitigation/*.jpg', { eager: true });
export const projectPhoto = (file: string) => files[`../assets/images/projects/water-mitigation/${file}`].default;

export interface Shot { file: string; stage: string; logo?: boolean; wide?: boolean }
export interface Area { area: string; shots: Shot[] }

export const waterProject: Area[] = [
  {
    area: 'Upstairs Hallway Bathroom',
    shots: [
      { file: 'upstairs-hallway-bathroom-initial-moisture-inspection.jpg', stage: 'Initial moisture inspection' },
      { file: 'upstairs-hallway-bathroom-tile-demolition.jpg', stage: 'Tile demolition' },
      { file: 'upstairs-hallway-bathroom-drying-equipment-in-place.jpg', stage: 'Drying equipment in place', wide: true },
      { file: 'upstairs-hallway-bathroom-surface-treatment-in-progress.jpg', stage: 'Surface treatment in progress', wide: true },
      { file: 'upstairs-hallway-bathroom-vacuuming-exposed-materials.jpg', stage: 'Vacuuming exposed materials' },
    ],
  },
  {
    area: 'Upstairs Hallway',
    shots: [
      { file: 'upstairs-hallway-initial-moisture-inspection.jpg', stage: 'Initial moisture inspection', wide: true },
      { file: 'upstairs-hallway-flooring-and-lower-wall-removed.jpg', stage: 'Flooring and lower wall removed' },
      { file: 'upstairs-hallway-drying-equipment-in-place.jpg', stage: 'Drying equipment in place' },
    ],
  },
  {
    area: 'Primary Bedroom',
    shots: [
      { file: 'primary-bedroom-initial-moisture-inspection.jpg', stage: 'Initial moisture inspection' },
      { file: 'primary-bedroom-moisture-monitoring.jpg', stage: 'Moisture monitoring', wide: true },
      { file: 'primary-bedroom-flooring-removal.jpg', stage: 'Flooring removal' },
      { file: 'primary-bedroom-vacuuming-exposed-materials.jpg', stage: 'Vacuuming exposed materials', wide: true },
      { file: 'primary-bedroom-drying-equipment-in-place.jpg', stage: 'Drying equipment in place' },
    ],
  },
  {
    area: 'Primary Bathroom',
    shots: [
      { file: 'primary-bathroom-initial-moisture-inspection.jpg', stage: 'Initial moisture inspection' },
      { file: 'primary-bathroom-tile-demolition.jpg', stage: 'Tile demolition' },
      { file: 'primary-bathroom-vacuuming-exposed-materials.jpg', stage: 'Vacuuming exposed materials', wide: true },
      { file: 'primary-bathroom-drying-equipment-in-place.jpg', stage: 'Drying equipment in place', wide: true },
    ],
  },
  {
    area: 'Primary Closet',
    shots: [
      { file: 'primary-closet-initial-moisture-inspection.jpg', stage: 'Initial moisture inspection' },
      { file: 'primary-closet-work-at-the-wall-base.jpg', stage: 'Work at the wall base' },
      { file: 'primary-closet-surface-treatment-in-progress.jpg', stage: 'Surface treatment in progress', wide: true },
      { file: 'primary-closet-drying-equipment-in-place.jpg', stage: 'Drying equipment in place' },
    ],
  },
  {
    area: 'Upstairs Bedroom 1',
    shots: [
      { file: 'upstairs-bedroom-1-initial-moisture-inspection.jpg', stage: 'Initial moisture inspection', wide: true },
      { file: 'upstairs-bedroom-1-moisture-check-on-exposed-floor.jpg', stage: 'Moisture check on exposed floor' },
      { file: 'upstairs-bedroom-1-drying-equipment-in-place.jpg', stage: 'Drying equipment in place' },
      { file: 'upstairs-bedroom-1-vacuuming-exposed-materials.jpg', stage: 'Vacuuming exposed materials', logo: true, wide: true },
    ],
  },
  {
    area: 'Upstairs Bedroom 2',
    shots: [
      { file: 'upstairs-bedroom-2-initial-moisture-inspection.jpg', stage: 'Initial moisture inspection' },
      { file: 'upstairs-bedroom-2-drying-after-wall-removal.jpg', stage: 'Drying after wall removal' },
      { file: 'upstairs-bedroom-2-work-at-exposed-wall-base.jpg', stage: 'Work at exposed wall base', wide: true },
    ],
  },
  {
    area: 'Upstairs Bedroom 3',
    shots: [
      { file: 'upstairs-bedroom-3-initial-moisture-inspection.jpg', stage: 'Initial moisture inspection' },
      { file: 'upstairs-bedroom-3-work-at-the-lower-wall.jpg', stage: 'Work at the lower wall', logo: true },
      { file: 'upstairs-bedroom-3-vacuuming-exposed-materials.jpg', stage: 'Vacuuming exposed materials', wide: true },
    ],
  },
  {
    area: 'Entrance Hallway',
    shots: [
      { file: 'entrance-hallway-initial-ceiling-inspection.jpg', stage: 'Initial ceiling inspection' },
      { file: 'entrance-hallway-flooring-removal.jpg', stage: 'Flooring removal', logo: true },
      { file: 'entrance-hallway-surface-treatment-in-progress.jpg', stage: 'Surface treatment in progress' },
    ],
  },
  {
    area: 'Sunroom',
    shots: [
      { file: 'sunroom-initial-moisture-inspection.jpg', stage: 'Initial moisture inspection', wide: true },
      { file: 'sunroom-selective-demolition.jpg', stage: 'Selective demolition', logo: true, wide: true },
      { file: 'sunroom-post-removal-cleanup.jpg', stage: 'Post-removal cleanup' },
      { file: 'sunroom-surface-treatment-in-progress.jpg', stage: 'Surface treatment in progress' },
    ],
  },
  {
    area: 'Dining Room',
    shots: [
      { file: 'dining-room-initial-moisture-inspection.jpg', stage: 'Initial moisture inspection' },
      { file: 'dining-room-wall-removal.jpg', stage: 'Wall removal', logo: true, wide: true },
      { file: 'dining-room-post-removal-cleanup.jpg', stage: 'Post-removal cleanup', logo: true },
      { file: 'dining-room-surface-treatment-in-progress.jpg', stage: 'Surface treatment in progress' },
    ],
  },
  {
    area: 'Kitchen',
    shots: [
      { file: 'kitchen-initial-moisture-inspection.jpg', stage: 'Initial moisture inspection', wide: true },
      { file: 'kitchen-ceiling-and-wall-openings.jpg', stage: 'Ceiling and wall openings' },
      { file: 'kitchen-flooring-removal.jpg', stage: 'Flooring removal' },
      { file: 'kitchen-surface-treatment-in-progress.jpg', stage: 'Surface treatment in progress' },
    ],
  },
  {
    area: 'Laundry Room',
    shots: [
      { file: 'laundry-room-initial-ceiling-moisture-check.jpg', stage: 'Initial ceiling moisture check' },
      { file: 'laundry-room-work-on-exposed-ceiling-framing.jpg', stage: 'Work on exposed ceiling framing' },
    ],
  },
  {
    area: 'Basement Hallway',
    shots: [
      { file: 'basement-hallway-initial-moisture-inspection.jpg', stage: 'Initial moisture inspection' },
      { file: 'basement-hallway-ceiling-demolition.jpg', stage: 'Ceiling demolition' },
      { file: 'basement-hallway-drying-equipment-in-place.jpg', stage: 'Drying equipment in place' },
    ],
  },
  {
    area: 'Basement Living Room',
    shots: [
      { file: 'basement-living-room-initial-moisture-inspection.jpg', stage: 'Initial moisture inspection' },
      { file: 'basement-living-room-flooring-removal.jpg', stage: 'Flooring removal', wide: true },
      { file: 'basement-living-room-drying-equipment-in-place.jpg', stage: 'Drying equipment in place' },
    ],
  },
  {
    area: 'Basement Kitchen',
    shots: [
      { file: 'basement-kitchen-initial-moisture-inspection.jpg', stage: 'Initial moisture inspection' },
      { file: 'basement-kitchen-selective-demolition.jpg', stage: 'Selective demolition', logo: true },
      { file: 'basement-kitchen-cleaning-exposed-ceiling-framing.jpg', stage: 'Cleaning exposed ceiling framing' },
      { file: 'basement-kitchen-drying-equipment-in-place.jpg', stage: 'Drying equipment in place' },
    ],
  },
  {
    area: 'Basement Bedroom',
    shots: [
      { file: 'basement-bedroom-initial-moisture-inspection.jpg', stage: 'Initial moisture inspection' },
      { file: 'basement-bedroom-flooring-removal.jpg', stage: 'Flooring removal', wide: true },
      { file: 'basement-bedroom-post-removal-cleanup.jpg', stage: 'Post-removal cleanup' },
      { file: 'basement-bedroom-drying-equipment-in-place.jpg', stage: 'Drying equipment in place' },
    ],
  },
  {
    area: 'Basement Storage Room',
    shots: [
      { file: 'basement-storage-room-floor-moisture-check.jpg', stage: 'Floor moisture check' },
      { file: 'basement-storage-room-post-removal-cleanup.jpg', stage: 'Post-removal cleanup', logo: true },
      { file: 'basement-storage-room-drying-equipment-in-place.jpg', stage: 'Drying equipment in place' },
    ],
  },
  {
    area: 'Basement Bathroom',
    shots: [
      { file: 'basement-bathroom-initial-moisture-inspection.jpg', stage: 'Initial moisture inspection' },
      { file: 'basement-bathroom-tile-demolition.jpg', stage: 'Tile demolition' },
      { file: 'basement-bathroom-vacuuming-exposed-materials.jpg', stage: 'Vacuuming exposed materials' },
      { file: 'basement-bathroom-drying-equipment-in-place.jpg', stage: 'Drying equipment in place' },
    ],
  },
  {
    area: 'Garage',
    shots: [
      { file: 'garage-initial-moisture-inspection.jpg', stage: 'Initial moisture inspection' },
      { file: 'garage-ceiling-demolition.jpg', stage: 'Ceiling demolition' },
      { file: 'garage-drying-equipment-in-place.jpg', stage: 'Drying equipment in place' },
    ],
  },
];
