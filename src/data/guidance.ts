// First-hour guidance per damage type (home page guide) and general FAQ.
// Safety advice paraphrases public guidance from the sources listed; keep it general and
// never promise response times, insurance outcomes or prices.

export interface GuideStep { title: string; note: string }
export interface Guide { id: string; label: string; heading: string; steps: GuideStep[]; tell: string; service: string }

export const firstHour: Guide[] = [
  {
    id: 'water',
    label: 'Water',
    heading: 'Water damage: what to do first',
    service: 'water-damage-restoration',
    steps: [
      { title: 'Stay away from electricity', note: 'If water is near outlets, cords or the panel, do not touch them. Use the breaker only from a dry spot.' },
      { title: 'Stop the source', note: 'Close the main water shut-off valve if the water comes from a pipe, fixture or appliance.' },
      { title: 'Photograph everything', note: 'Take photos and video of the water and damaged items before anything is moved or thrown out.' },
      { title: 'Move what you can', note: 'Lift furniture off wet floors and move rugs, papers and valuables to a dry room.' },
      { title: 'Start drying quickly', note: 'The EPA advises drying wet materials within 24 to 48 hours to help prevent mold.' },
    ],
    tell: 'Where the water came from, which rooms are wet, and whether it is clean water or from a sewer or flood.',
  },
  {
    id: 'fire',
    label: 'Fire',
    heading: 'Fire and smoke: what to do first',
    service: 'fire-damage-restoration',
    steps: [
      { title: 'Wait for clearance', note: 'Do not go back in until the fire department says the building is safe to enter.' },
      { title: 'Leave utilities off', note: 'Keep gas and power off until a professional has confirmed they are safe.' },
      { title: 'Photograph the damage', note: 'Record fire, smoke and water damage in every room, including contents.' },
      { title: 'Do not scrub soot', note: 'Wiping walls or upholstery can smear soot deeper into porous surfaces.' },
      { title: 'Secure the building', note: 'Openings in roofs, walls and windows need boarding or tarps to keep weather out.' },
    ],
    tell: 'Which rooms burned, how far smoke spread, and whether water was used to put the fire out.',
  },
  {
    id: 'mold',
    label: 'Mold',
    heading: 'Mold: what to do first',
    service: 'mold-remediation',
    steps: [
      { title: 'Leave it undisturbed', note: 'Scraping, brushing or dry-sweeping visible mold can release spores into the air.' },
      { title: 'Look for the moisture', note: 'Mold needs water. Check for a leak, condensation or high humidity nearby.' },
      { title: 'Keep it contained', note: 'Close the door to the room and avoid running fans that blow across the growth.' },
      { title: 'Size it up', note: 'EPA guidance suggests professional help when mold covers more than about 10 square feet.' },
    ],
    tell: 'Where the mold is, roughly how large the area is, and any leak or flooding in that spot before.',
  },
  {
    id: 'storm',
    label: 'Storm',
    heading: 'Storm damage: what to do first',
    service: 'storm-damage-restoration',
    steps: [
      { title: 'Watch for power lines', note: 'Stay well clear of downed lines and report them to your utility company.' },
      { title: 'Check from outside first', note: 'Look for roof, window and structural damage. If the building looks unsafe, stay out.' },
      { title: 'Keep more water out', note: 'If it is safe, move belongings away from leaks and catch dripping water.' },
      { title: 'Photograph the damage', note: 'Record roof, window, tree and interior damage before cleanup starts.' },
    ],
    tell: 'What was damaged (roof, windows, trees), whether water is coming in, and if anyone is at risk.',
  },
];

export const guidanceSources = [
  { label: 'EPA: mold and moisture', href: 'https://www.epa.gov/mold' },
  { label: 'Ready.gov: floods', href: 'https://www.ready.gov/floods' },
  { label: 'Ready.gov: home fires', href: 'https://www.ready.gov/home-fires' },
  { label: 'Ready.gov: severe weather', href: 'https://www.ready.gov/severe-weather' },
];

export const homeFaqs = [
  {
    q: 'What should I do immediately after water damage?',
    a: 'Make sure everyone is safe and stay away from water near outlets or the electrical panel. If you can do it safely, shut off the water source, photograph the damage and move belongings to a dry area. Then call a restoration company. The EPA advises drying wet materials within 24 to 48 hours to help prevent mold.',
  },
  {
    q: 'Do you provide emergency restoration services?',
    a: 'Yes. Our team is available 24 hours a day, 7 days a week for emergency restoration. Call (404) 369-7787 whenever water, fire, storm or mold damage needs immediate attention.',
  },
  {
    q: 'How does the restoration process work?',
    a: 'It starts with your call. We assess the damage, stop it from getting worse (removing water, drying the structure, containing mold or securing openings) and then clean, repair and rebuild the affected areas so the property can be used again.',
  },
  {
    q: 'Do you provide commercial restoration services?',
    a: 'Yes. NDB Restoration works with businesses and commercial property owners as well as homeowners, on water, fire, mold and storm damage.',
  },
  {
    q: 'What are the signs of mold damage?',
    a: 'A musty smell, visible spots or fuzzy growth (often black, green, gray or white), peeling paint, warped drywall and ongoing moisture such as condensation or a past leak. Mold can also grow out of sight behind walls, under flooring and in crawl spaces.',
  },
  {
    q: 'Which areas do you serve?',
    a: 'We are based in Atlanta, Georgia and serve homes and businesses in Atlanta and nearby communities. Call (404) 369-7787 to confirm service at your address.',
  },
];
