import type { ImageMetadata } from 'astro';
import fireInspection from '../assets/images/fire-inspection.jpg';
import moldWall from '../assets/images/mold-wall.jpg';
import moldWide from '../assets/images/mold-wide.jpg';
import stormStructure from '../assets/images/storm-structure.jpg';
import floodPumping from '../assets/images/atlanta-flood-pumping-2009.jpg';
import flood2009 from '../assets/images/atlanta-flood-2009.jpg';
import kitchen from '../assets/images/kitchen-finished.jpg';
import skyline from '../assets/images/atlanta-skyline.jpg';
import { projectPhoto } from './projects';

export interface Step { title: string; text: string }
export interface Faq { q: string; a: string }
export interface Picture { src: ImageMetadata; alt: string; caption?: string; mono?: boolean; /** Links the caption to the Our Work page. */ project?: boolean }

export interface Service {
  slug: string;
  name: string;
  /** Unique H1 for the service page. */
  title: string;
  metaTitle: string;
  metaDescription: string;
  /** One sentence used on the home page, the services index and related links. */
  summary: string;
  /** Three plain terms shown beside the summary on the home page. */
  terms: [string, string, string];
  featured: boolean;
  hero: Picture;
  detail?: Picture;
  intro: string[];
  solves: string[];
  signs: string[];
  process: Step[];
  local: string;
  faqs: Faq[];
  related: string[];
}

const flood2009Caption = 'Flooding near Camp Creek Parkway, Atlanta, September 2009. Photo: U.S. Geological Survey.';

export const services: Service[] = [
  {
    slug: 'water-damage-restoration',
    name: 'Water Damage Restoration',
    title: 'Water damage restoration in Atlanta, GA',
    metaTitle: 'Water Damage Restoration in Atlanta, GA | 24/7 | NDB Restoration',
    metaDescription:
      'Burst pipe, leak or flooding in Atlanta? NDB Restoration extracts water, dries the structure and repairs the damage for homes and businesses. Call (470) 895-2938, 24/7.',
    summary: 'Water extraction, drying and repairs after leaks, burst pipes and flooding.',
    terms: ['Burst pipes', 'Appliance leaks', 'Flooding'],
    featured: true,
    // ponytail: masthead heroes need a source ≥1536px wide; the 704px water shot sits in the 4:5 detail slot instead.
    hero: { src: flood2009, alt: 'Floodwater covering an Atlanta interstate in September 2009, with a survey boat in the foreground', caption: flood2009Caption, mono: true },
    detail: { src: projectPhoto('upstairs-hallway-bathroom-vacuuming-exposed-materials.jpg'), alt: 'Technician in a protective suit vacuuming exposed materials in a hallway bathroom after water damage', caption: 'Vacuuming exposed materials in a hallway bathroom. NDB Restoration project photo.', project: true },
    intro: [
      'Water moves fast. Within minutes it runs under flooring, wicks up drywall and soaks into insulation, and the damage keeps growing until the water is removed and the building is dry.',
      'NDB Restoration handles water damage from the emergency through the repairs: we remove the water, dry the structure, deal with damaged materials and restore the rooms that were affected. Our emergency line is available 24/7.',
    ],
    solves: [
      'Burst or frozen pipes, including lines in crawl spaces and exterior walls',
      'Leaking water heaters, washing machines, dishwashers and ice-maker lines',
      'Overflowing toilets, tubs and sinks',
      'Roof leaks and water coming in after heavy rain',
      'Basement and crawl space water',
      'Flooding from storms and rising water',
    ],
    signs: [
      'Stains or soft spots on ceilings and walls',
      'Floors that buckle, cup or feel spongy',
      'Paint or wallpaper that bubbles or peels',
      'A musty smell that does not go away',
      'An unexplained jump in your water bill',
      'Standing water or damp insulation in a crawl space',
    ],
    process: [
      { title: 'Stop and assess', text: 'We confirm the source is stopped, check the area for electrical and structural hazards, and map how far the water has travelled, including into walls and subfloors.' },
      { title: 'Extract the water', text: 'Standing water is pumped and vacuumed out. Removing as much water as possible first shortens the drying time that follows.' },
      { title: 'Remove what cannot be saved', text: 'Saturated materials that cannot be dried in place, such as some carpet pad, insulation or drywall, are removed so the structure behind them can dry.' },
      { title: 'Dry and monitor', text: 'Air movers and dehumidifiers dry the building. Moisture is checked until materials are back to normal levels, not just dry to the touch.' },
      { title: 'Repair and restore', text: 'We repair and rebuild the affected areas, from drywall and flooring to finishes, so the rooms can be used again.' },
    ],
    local:
      'Atlanta sees heavy summer thunderstorms and occasional hard freezes, and many homes here sit over crawl spaces where leaks go unnoticed. Both can lead to water damage that spreads well beyond what you can see.',
    faqs: [
      { q: 'How quickly should water damage be dried?', a: 'As soon as possible. The U.S. Environmental Protection Agency advises drying water-damaged materials within 24 to 48 hours to help prevent mold growth. Call us as soon as the area is safe.' },
      { q: 'Can I dry it myself with fans?', a: 'Small, clean spills on hard surfaces often can be. Water that has soaked into carpet, drywall, subfloors or insulation usually cannot be dried with household fans alone, and moisture left behind can lead to mold and odors.' },
      { q: 'Do you handle the repairs after drying?', a: 'Yes. Our work covers the emergency response through the structural repairs, so you do not need a separate company to rebuild the damaged areas.' },
      { q: 'Should I turn off the electricity?', a: 'Only if you can reach the breaker panel while standing on a dry surface. If water is near outlets, cords or the panel, stay away and let a professional or the utility make it safe.' },
    ],
    related: ['water-extraction', 'structural-drying', 'mold-remediation'],
  },
  {
    slug: 'fire-damage-restoration',
    name: 'Fire Damage Restoration',
    title: 'Fire and smoke damage restoration in Atlanta',
    metaTitle: 'Fire & Smoke Damage Restoration in Atlanta, GA | NDB Restoration',
    metaDescription:
      'After a fire in Atlanta, NDB Restoration secures the property, cleans smoke and soot, and manages the restoration and reconstruction. Call (470) 895-2938, 24/7.',
    summary: 'Cleanup and restoration for properties affected by fire, smoke and soot.',
    terms: ['Smoke and soot', 'Water from firefighting', 'Reconstruction'],
    featured: true,
    hero: { src: fireInspection, alt: 'Two restoration technicians in respirators inspecting a smoke-blackened wall with a thermal reader', mono: true },
    intro: [
      'A fire leaves more behind than burned materials. Smoke and soot travel through the whole building, odors settle into fabrics and framing, and the water used to put the fire out brings its own damage.',
      'NDB Restoration manages fire damage restoration from start to finish: securing the property, cleaning smoke and soot, drying out water from firefighting, and the reconstruction that brings the building back. The process is handled with care, because a fire is one of the hardest things a family or business can go through.',
    ],
    solves: [
      'Kitchen and appliance fires',
      'Smoke and soot spread to rooms the fire never reached',
      'Lingering smoke odor in walls, contents and HVAC systems',
      'Water damage from fire hoses and sprinklers',
      'Openings in roofs, walls and windows that need securing',
      'Structural repairs and rebuilding',
    ],
    signs: [
      'Black or gray film on walls, ceilings and around vents',
      'Yellow or brown staining on surfaces',
      'Smoke odor that returns after cleaning or on humid days',
      'Discolored grout, fixtures or appliances',
      'Wet materials left from firefighting',
    ],
    process: [
      { title: 'Secure the property', text: 'Once the fire department releases the building, openings are boarded or tarped to protect it from weather and entry.' },
      { title: 'Assess the damage', text: 'We document fire, smoke and water damage room by room and identify what can be cleaned and what needs to be replaced.' },
      { title: 'Remove water and debris', text: 'Water from firefighting is extracted and the structure is dried. Debris and materials that cannot be saved are removed.' },
      { title: 'Clean smoke and soot', text: 'Surfaces and restorable contents are cleaned with methods suited to each material, and odor is treated at its source rather than masked.' },
      { title: 'Rebuild', text: 'We manage the repairs and reconstruction needed to return the property to use.' },
    ],
    local:
      'Fire damage in Atlanta homes is often followed by water damage from firefighting, and in our humid climate that water needs to be dried quickly. We handle both as one job.',
    faqs: [
      { q: 'When can I go back into the property after a fire?', a: 'Only when the fire department says it is safe. Even then, avoid areas with structural damage and keep utilities off until a professional has checked them.' },
      { q: 'Should I clean soot myself?', a: 'Hold off on scrubbing walls, upholstery or carpet. Soot can smear and set into porous surfaces, which makes professional cleaning harder.' },
      { q: 'Can smoke odor be removed completely?', a: 'In many cases, yes, once the source is cleaned or removed. Odor that has penetrated materials deeply may require those materials to be replaced. We will tell you which applies after the assessment.' },
      { q: 'Do you also repair the structure?', a: 'Yes. We manage complete restoration and reconstruction, so one team is responsible from cleanup through the final repairs.' },
    ],
    related: ['water-damage-restoration', 'storm-damage-restoration', 'residential-restoration'],
  },
  {
    slug: 'mold-remediation',
    name: 'Mold Remediation',
    title: 'Mold remediation in Atlanta, GA',
    metaTitle: 'Mold Remediation & Removal in Atlanta, GA | NDB Restoration',
    metaDescription:
      'Mold in your Atlanta home or building? NDB Restoration finds the moisture source, contains the area, removes the mold and helps prevent it from returning. Call (470) 895-2938.',
    summary: 'Identifying, containing and removing mold, and fixing the moisture behind it.',
    terms: ['Containment', 'Removal', 'Moisture source'],
    featured: true,
    hero: { src: moldWide, alt: 'Two technicians in respirators checking a mold-covered wall with a moisture reader and a brush', mono: true },
    detail: { src: moldWall, alt: 'Technician in a respirator and protective suit treating heavy mold growth on an interior wall', mono: true },
    intro: [
      'Mold grows wherever moisture is left alone: after a leak, a flood, or in rooms with poor ventilation and high humidity. Removing what you can see does not solve the problem if the moisture behind it is still there.',
      'NDB Restoration does more than remove mold. We find out why it formed, contain the affected area so spores are not spread through the building, remove the contaminated materials and growth, and help prevent it from coming back.',
    ],
    solves: [
      'Mold after leaks, flooding or water damage',
      'Growth in bathrooms, laundry rooms and kitchens',
      'Mold in crawl spaces, basements and attics',
      'Musty odors with no visible source',
      'Mold found during a sale, inspection or renovation',
    ],
    signs: [
      'Black, green, gray or white spots or fuzzy growth',
      'A persistent musty, earthy smell',
      'Peeling paint or warped drywall',
      'Condensation on windows, pipes or ductwork',
      'A past leak or flood in the same area',
      'Allergy-like symptoms that ease when you leave the building',
    ],
    process: [
      { title: 'Inspect and find the moisture', text: 'We look for the leak, condensation or humidity that is feeding the mold, and check how far the growth extends, including behind walls and under flooring.' },
      { title: 'Contain the area', text: 'The work area is isolated so that disturbing the mold does not spread spores into clean parts of the building.' },
      { title: 'Remove and clean', text: 'Contaminated porous materials are removed and affected surfaces are cleaned.' },
      { title: 'Dry and correct', text: 'The area is dried and the moisture problem is addressed, because mold returns if the conditions that caused it remain.' },
      { title: 'Restore', text: 'Removed materials are replaced and the area is rebuilt.' },
    ],
    local:
      'Atlanta’s humid summers keep indoor moisture high, and crawl spaces and basements are common places for mold to start. Controlling humidity is part of keeping it from returning.',
    faqs: [
      { q: 'Can I clean mold myself?', a: 'The EPA suggests that a homeowner can usually handle a moldy area smaller than about 10 square feet, provided the moisture problem is fixed. Larger areas, mold inside walls or HVAC systems, and mold after contaminated water are jobs for a professional.' },
      { q: 'Will bleach get rid of mold?', a: 'Bleach can lighten stains on hard surfaces, but it does not fix the moisture that caused the mold and does not work well on porous materials like drywall and wood.' },
      { q: 'Why does mold keep coming back?', a: 'Because the moisture source is still there. A leak, condensation or high humidity must be corrected, or the mold will return after cleaning.' },
      { q: 'Is all mold dangerous?', a: 'Mold can affect health, especially for people with allergies, asthma or weakened immune systems. Any mold growing indoors should be removed and its cause fixed.' },
    ],
    related: ['water-damage-restoration', 'structural-drying', 'residential-restoration'],
  },
  {
    slug: 'storm-damage-restoration',
    name: 'Storm Damage Restoration',
    title: 'Storm damage restoration in Atlanta',
    metaTitle: 'Storm Damage Restoration in Atlanta, GA | NDB Restoration',
    metaDescription:
      'Roof leaks, fallen limbs, broken windows or flooding after a storm in Atlanta? NDB Restoration secures the property and repairs storm damage. Call (470) 895-2938, 24/7.',
    summary: 'Recovery after severe weather: water intrusion, roof and window damage, debris.',
    terms: ['Wind and hail', 'Water intrusion', 'Fallen trees'],
    featured: true,
    hero: { src: stormStructure, alt: 'Restoration crew in protective suits clearing debris under a damaged, open roof structure', mono: true },
    detail: { src: flood2009, alt: 'Floodwater covering an Atlanta interstate in September 2009, with a survey boat in the foreground', caption: flood2009Caption, mono: true },
    intro: [
      'Atlanta weather can change quickly. A single storm can bring down trees and limbs, break windows, lift roofing and send water into the building, and the effects can last long after the storm has passed.',
      'Water that gets in during a storm can lead to mold and structural problems if it is not dealt with right away. NDB Restoration secures the property, removes the water and repairs the damage. We also offer tree services, so ask us about trees and limbs brought down by the storm.',
    ],
    solves: [
      'Roof leaks and water coming through ceilings',
      'Broken windows and doors',
      'Trees and limbs down on or around the property',
      'Flooding and water in basements or crawl spaces',
      'Damaged siding, gutters and exterior surfaces',
      'Mold that starts after storm water gets in',
    ],
    signs: [
      'New ceiling stains or drips after rain',
      'Missing or lifted shingles and debris in gutters',
      'Cracked or broken glass',
      'Water in the basement or crawl space',
      'Leaning trees or broken limbs near the house',
    ],
    process: [
      { title: 'Make it safe', text: 'We check for hazards and secure the property with boarding or tarps to stop more water and weather from getting in.' },
      { title: 'Assess the damage', text: 'Roof, windows, interior finishes and contents are inspected and documented, including water that has travelled into walls and ceilings.' },
      { title: 'Remove water and debris', text: 'Water is extracted, debris is cleared and the structure is dried to prevent mold.' },
      { title: 'Repair and restore', text: 'We repair the damaged areas so the property is weather-tight and usable again.' },
    ],
    local:
      'Atlanta is known for its tree canopy, and fallen trees and limbs are among the most common sources of storm damage here, along with heavy rain that overwhelms gutters and drainage.',
    faqs: [
      { q: 'What should I do right after a storm damages my property?', a: 'Stay clear of downed power lines and report them to your utility. Check the building from the outside before going in, take photos of the damage, and call us to secure the property.' },
      { q: 'Can you cover a damaged roof temporarily?', a: 'Yes. Securing openings with tarps or boarding is part of our storm response, to keep more water out until repairs are made.' },
      { q: 'Do you remove fallen trees?', a: 'We offer tree services. Call us to discuss the trees or limbs on your property.' },
    ],
    related: ['water-damage-restoration', 'water-extraction', 'commercial-restoration'],
  },
  {
    slug: 'water-extraction',
    name: 'Water Extraction',
    title: 'Water extraction services in Atlanta',
    metaTitle: 'Emergency Water Extraction in Atlanta, GA | NDB Restoration',
    metaDescription:
      'Standing water in your Atlanta home or business? NDB Restoration pumps and extracts water from floors, carpet, basements and crawl spaces. Call (470) 895-2938, 24/7.',
    summary: 'Pumping and extracting standing water from floors, carpet, basements and crawl spaces.',
    terms: ['Standing water', 'Wet carpet', 'Basements'],
    featured: false,
    hero: { src: floodPumping, alt: 'Floodwater being pumped out of a flooded building through a large hose in Atlanta, October 2009', caption: 'Floodwater being pumped from an Atlanta building after the September 2009 floods. Photo: FEMA / George Armstrong.', mono: true },
    detail: { src: projectPhoto('basement-living-room-initial-moisture-inspection.jpg'), alt: 'Thermal moisture reader held over a basement living-room floor', caption: 'Initial moisture inspection in a basement living room. NDB Restoration project photo.', project: true },
    intro: [
      'Extraction is the first step of any water damage job. The more water that is physically removed at the start, the less time and equipment the drying takes, and the less the water soaks into the building.',
      'NDB Restoration removes standing water from living areas, basements and crawl spaces, and extracts water from carpet and pad. When carpet cannot be saved, we remove it so the floor beneath can dry.',
    ],
    solves: [
      'Standing water from leaks, overflows and burst pipes',
      'Flooded basements and crawl spaces',
      'Soaked carpet and carpet pad',
      'Water left after firefighting',
    ],
    signs: [
      'Visible standing water',
      'Carpet that squelches underfoot',
      'Water pooling along baseboards',
      'Damp or sagging insulation in a crawl space',
    ],
    process: [
      { title: 'Check safety', text: 'Electrical hazards and contamination are assessed before work starts. Water from sewage or floodwater is handled as contaminated.' },
      { title: 'Pump and extract', text: 'Pumps and extraction equipment remove standing water and pull water out of carpet and pad.' },
      { title: 'Remove wet materials', text: 'Carpet, pad and other materials that cannot be dried in place are removed.' },
      { title: 'Move to drying', text: 'Once the water is out, structural drying begins and moisture is monitored.' },
    ],
    local:
      'Basements and crawl spaces in Atlanta homes collect water quickly during heavy rain, especially where Georgia clay soil drains slowly around the foundation.',
    faqs: [
      { q: 'Can wet carpet be saved?', a: 'Sometimes. It depends on how long it has been wet, the type of water and the carpet itself. Carpet soaked by sewage or floodwater is generally removed. We will tell you which applies after we see it.' },
      { q: 'Is extraction the same as drying?', a: 'No. Extraction removes the water you can see and the water held in carpet. Drying removes the moisture left in the structure afterwards. Both are needed.' },
    ],
    related: ['water-damage-restoration', 'structural-drying', 'storm-damage-restoration'],
  },
  {
    slug: 'structural-drying',
    name: 'Structural Drying',
    title: 'Structural drying in Atlanta',
    metaTitle: 'Structural Drying & Dehumidification in Atlanta, GA | NDB Restoration',
    metaDescription:
      'NDB Restoration dries walls, subfloors and framing after water damage in Atlanta, with moisture checks until materials are truly dry. Call (470) 895-2938.',
    summary: 'Drying walls, floors and framing after water damage, checked until it is truly dry.',
    terms: ['Air movers', 'Dehumidifiers', 'Moisture checks'],
    featured: false,
    hero: { src: floodPumping, alt: 'Floodwater being pumped out of a flooded building through a large hose in Atlanta, October 2009', caption: 'Floodwater being pumped from an Atlanta building after the September 2009 floods. Photo: FEMA / George Armstrong.', mono: true },
    detail: { src: projectPhoto('basement-living-room-drying-equipment-in-place.jpg'), alt: 'Rows of air movers drying a basement living room', caption: 'Drying equipment in place in a basement living room. NDB Restoration project photo.', project: true },
    intro: [
      'A floor can feel dry while the subfloor, drywall and framing underneath are still wet. Moisture left inside the structure leads to warping, odors and mold weeks later.',
      'Structural drying removes that hidden moisture. NDB Restoration sets up air movement and dehumidification for the space and checks the materials until they are back to normal moisture levels.',
    ],
    solves: [
      'Wet drywall, subfloors and framing after a leak or flood',
      'Moisture trapped under flooring',
      'Damp crawl spaces and basements',
      'High indoor humidity after water damage',
    ],
    signs: [
      'Musty odor after a water event',
      'Drywall that feels soft or shows a tide line',
      'Flooring that starts to cup or lift days later',
      'Condensation on windows and cold surfaces',
    ],
    process: [
      { title: 'Measure', text: 'Moisture readings show which materials are wet and how far the water has travelled.' },
      { title: 'Set up drying', text: 'Air movers and dehumidifiers are placed for the space. Where needed, small openings or removed baseboards let air reach wall cavities.' },
      { title: 'Monitor', text: 'Readings are taken as the drying progresses and the equipment is adjusted.' },
      { title: 'Confirm dry', text: 'Drying is finished when the materials reach normal levels, not when the surface feels dry.' },
    ],
    local:
      'In Atlanta’s humid climate, opening the windows rarely helps a wet building dry. Controlled dehumidification is what brings moisture down.',
    faqs: [
      { q: 'How long does structural drying take?', a: 'It depends on the materials, how wet they are and how long they were wet. We measure moisture throughout and will tell you what to expect once drying is under way.' },
      { q: 'Why not just open the windows?', a: 'Outdoor air in Atlanta is often humid, so it can slow drying instead of helping. Dehumidifiers remove moisture from the air in a controlled way.' },
    ],
    related: ['water-damage-restoration', 'water-extraction', 'mold-remediation'],
  },
  {
    slug: 'residential-restoration',
    name: 'Residential Restoration',
    title: 'Residential restoration in Atlanta',
    metaTitle: 'Home Damage Restoration in Atlanta, GA | NDB Restoration',
    metaDescription:
      'Water, fire, mold and storm damage restoration for Atlanta homeowners, from the emergency response to the final repairs. Call NDB Restoration at (470) 895-2938, 24/7.',
    summary: 'Restoration for homeowners, from the first emergency call to the final repairs.',
    terms: ['Single-family homes', 'Emergency response', 'Repairs'],
    featured: false,
    hero: { src: stormStructure, alt: 'Restoration crew in protective suits clearing debris under a damaged, open roof structure', mono: true },
    detail: { src: kitchen, alt: 'Finished kitchen with a dark island, white stone counters and marble floor', mono: false },
    intro: [
      'When your home is damaged, you need someone to make it safe, explain what is happening and get your family back to normal as soon as possible.',
      'NDB Restoration works with homeowners on water, fire, mold and storm damage. One team handles the emergency, the cleanup and the repairs, so you are not coordinating several contractors while you deal with everything else.',
    ],
    solves: [
      'Emergency water, fire and storm damage',
      'Mold in living areas, crawl spaces and attics',
      'Repairs to drywall, flooring and finishes after a loss',
      'Remodeling and renovation work after restoration',
    ],
    signs: [
      'Any active leak, flooding or smoke damage',
      'Stains, odors or soft spots that point to hidden moisture',
      'Damage left after a storm',
    ],
    process: [
      { title: 'Call us', text: 'Tell us what happened and where. We will explain the next steps and what to do in the meantime.' },
      { title: 'Assessment', text: 'We inspect the damage and explain what needs to be done.' },
      { title: 'Mitigation', text: 'We stop the damage from spreading: extraction, drying, containment or securing the home.' },
      { title: 'Restoration', text: 'We repair and rebuild the damaged areas of your home.' },
    ],
    local:
      'We serve homeowners in Atlanta and nearby communities, from older intown houses with crawl spaces to newer homes with finished basements.',
    faqs: [
      { q: 'Do I need to leave my home during restoration?', a: 'It depends on the damage and which rooms are affected. We will discuss it with you after the assessment.' },
      { q: 'Do you do remodeling as well?', a: 'Yes. In addition to restoration, NDB Restoration offers construction services such as remodeling, renovations and structural repairs.' },
    ],
    related: ['water-damage-restoration', 'fire-damage-restoration', 'mold-remediation'],
  },
  {
    slug: 'commercial-restoration',
    name: 'Commercial Restoration',
    title: 'Commercial restoration in Atlanta',
    metaTitle: 'Commercial Property Restoration in Atlanta, GA | NDB Restoration',
    metaDescription:
      'Water, fire, mold and storm damage restoration for Atlanta businesses and commercial properties. Emergency line available 24/7: (470) 895-2938.',
    summary: 'Restoration for businesses and commercial properties, planned around your operations.',
    terms: ['Offices and retail', 'Multi-unit buildings', 'Facilities'],
    featured: false,
    hero: { src: skyline, alt: 'Downtown and Midtown Atlanta skyline at night seen from Buckhead', caption: 'Atlanta skyline from Buckhead. Photo: Chuck Koehler, CC BY 2.0.', mono: false },
    detail: { src: floodPumping, alt: 'Floodwater being pumped out of a flooded building through a large hose in Atlanta, October 2009', mono: true },
    intro: [
      'For a business, property damage means lost time as well as repair costs. Getting the building safe and usable again quickly matters as much as the restoration itself.',
      'NDB Restoration handles water, fire, mold and storm damage in commercial properties. We plan the work with you, keep you informed as it progresses, and coordinate the repairs needed to reopen affected areas.',
    ],
    solves: [
      'Water damage from plumbing failures, roof leaks and flooding',
      'Fire and smoke damage',
      'Mold in commercial and multi-unit buildings',
      'Storm damage to roofs, windows and building envelopes',
    ],
    signs: [
      'Active leaks or flooding in any part of the building',
      'Ceiling tile stains and musty odors',
      'Damage reported by tenants after a storm',
    ],
    process: [
      { title: 'Emergency response', text: 'Call our 24/7 line. We discuss the situation and what to do until we arrive.' },
      { title: 'Assessment and plan', text: 'We assess the damage and agree a plan that takes your operations, tenants and access into account.' },
      { title: 'Mitigation', text: 'The damage is stopped from spreading so unaffected areas can stay in use where it is safe.' },
      { title: 'Restoration', text: 'We repair the damaged areas and return them to service.' },
    ],
    local:
      'We work with businesses and property owners in Atlanta and nearby communities. Call to discuss your property and its schedule.',
    faqs: [
      { q: 'Can you work around our business hours?', a: 'Tell us about your hours and constraints when you call. We plan the work with you and will discuss what is possible for your property.' },
      { q: 'Do you work with property managers?', a: 'Yes. We work with owners and managers of commercial and multi-unit properties.' },
    ],
    related: ['water-damage-restoration', 'fire-damage-restoration', 'storm-damage-restoration'],
  },
];

export const featuredServices = services.filter((s) => s.featured);
export const getService = (slug: string) => services.find((s) => s.slug === slug);
