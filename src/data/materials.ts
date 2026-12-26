/**
 * What Solbright trades in: a page per category (/materials/<slug>/). The categories are the plan's; the client
 * confirms which they stock.
 *
 * SAMPLE rows: ordinary sizes sold in India, so the pages can be judged with believable content. Replace every row
 * with the client's own brands and models, from the makers' data sheets, then set SAMPLE to false.
 */
export const SAMPLE = true;

export interface Row {
  id: string;
  name: string;
  /** The large figure of the row (first column after the name). */
  main: string;
  /** The other columns, in the order of `columns`. */
  cells: string[];
  /** The value of each filter, in the order of `filters`; the first is also the row's tag. */
  is: string[];
  /** Panels only: watts of one, for the list's kW total. */
  watts?: number;
  /** What it is counted in, when not the category's unit. */
  unit?: string;
}
export interface Category {
  id: 'panels' | 'inverters' | 'batteries' | 'structures' | 'cables' | 'protection';
  slug: string;
  name: string;
  /** One line on the cards. */
  text: string;
  title: string;
  description: string;
  lead: string;
  unit: string;
  /** What the count says: "6 panels". */
  counted: [one: string, many: string];
  mainColumn: string;
  columns: string[];
  filters: string[];
  rows: Row[];
  guideTitle: string;
  guide: [q: string, a: string][];
}

export const CATEGORIES: Category[] = [
  {
    id: 'panels', slug: 'solar-panels', name: 'Solar panels', unit: 'panels', counted: ['panel', 'panels'],
    text: 'DCR and non-DCR modules, by the piece or by the pallet.',
    title: 'Solar panels: DCR and non-DCR, TOPCon and Mono PERC | Solbright',
    description: "Compare DCR and non-DCR solar panels by technology, watts, efficiency, size and weight. Add the ones you need to a list and ask Solbright for today's price.",
    lead: 'Compare by watts, size and cell type, set your quantity, and ask for today’s price on WhatsApp.',
    mainColumn: 'Watts', columns: ['Efficiency', 'Cells', 'Size', 'Weight'], filters: ['Cells made in India', 'Technology'],
    rows: [
      { id: 'topcon-610', name: 'TOPCon bifacial, 132 cell', main: '610–625', watts: 610, cells: ['22.6 to 23.1%', '132 half-cut', '2382 × 1134 × 30 mm', '33 kg'], is: ['Non-DCR', 'TOPCon'] },
      { id: 'topcon-575', name: 'TOPCon bifacial, 144 cell', main: '575–590', watts: 575, cells: ['22.3 to 22.8%', '144 half-cut', '2278 × 1134 × 30 mm', '32 kg'], is: ['Non-DCR', 'TOPCon'] },
      { id: 'topcon-dcr-570', name: 'TOPCon bifacial, 144 cell', main: '570–580', watts: 570, cells: ['22.1 to 22.5%', '144 half-cut', '2278 × 1134 × 30 mm', '32 kg'], is: ['DCR', 'TOPCon'] },
      { id: 'perc-540', name: 'Mono PERC, 144 cell', main: '540–550', watts: 540, cells: ['20.9 to 21.3%', '144 half-cut', '2278 × 1134 × 35 mm', '28 kg'], is: ['Non-DCR', 'Mono PERC'] },
      { id: 'perc-dcr-530', name: 'Mono PERC bifacial, 144 cell', main: '530–540', watts: 530, cells: ['20.5 to 20.9%', '144 half-cut', '2278 × 1134 × 35 mm', '32 kg'], is: ['DCR', 'Mono PERC'] },
      { id: 'poly-dcr-335', name: 'Polycrystalline, 72 cell', main: '335–340', watts: 335, cells: ['17.3 to 17.5%', '72 full', '1960 × 990 × 40 mm', '22 kg'], is: ['DCR', 'Polycrystalline'] },
    ],
    guideTitle: 'Which panel for which job',
    guide: [
      ['DCR or non-DCR?', 'DCR panels use solar cells made in India. Some government schemes accept only DCR, so check the scheme’s rule before you buy.'],
      ['TOPCon or Mono PERC?', 'TOPCon gives more watts from the same roof and loses less in heat. Mono PERC is the older, widely used type.'],
      ['Is bifacial worth it?', 'Bifacial panels also take light from behind. They gain most on raised structures over a pale surface, and little when fixed flat on a shed.'],
      ['Will it fit?', 'A 144-cell panel is about 2.3 m by 1.1 m. Leave space between rows for shadow and for cleaning.'],
    ],
  },
  {
    id: 'inverters', slug: 'inverters', name: 'Inverters', unit: 'units', counted: ['inverter', 'inverters'],
    text: 'On-grid, off-grid and hybrid, single and three phase.',
    title: 'Solar inverters: on-grid, off-grid and hybrid | Solbright',
    description: "Single-phase and three-phase solar inverters for on-grid, off-grid and hybrid systems. Compare the capacity and ask Solbright for today's price.",
    lead: 'Pick by the kind of system and the connection at the site, then ask for today’s price.',
    mainColumn: 'Capacity', columns: ['Phase', 'Panel inputs (MPPT)', 'Battery'], filters: ['System', 'Connection'],
    rows: [
      { id: 'inv-on-3', name: 'On-grid string inverter', main: '3 kW', cells: ['Single', '1', 'None'], is: ['On-grid', 'Single phase'] },
      { id: 'inv-on-5', name: 'On-grid string inverter', main: '5 kW', cells: ['Single', '2', 'None'], is: ['On-grid', 'Single phase'] },
      { id: 'inv-on-10', name: 'On-grid string inverter', main: '10 kW', cells: ['Three', '2', 'None'], is: ['On-grid', 'Three phase'] },
      { id: 'inv-on-50', name: 'On-grid string inverter', main: '50 kW', cells: ['Three', '4', 'None'], is: ['On-grid', 'Three phase'] },
      { id: 'inv-off-3', name: 'Off-grid inverter', main: '3 kVA', cells: ['Single', '1', '24 V or 48 V'], is: ['Off-grid', 'Single phase'] },
      { id: 'inv-hy-5', name: 'Hybrid inverter', main: '5 kW', cells: ['Single', '2', '48 V'], is: ['Hybrid', 'Single phase'] },
      { id: 'inv-hy-10', name: 'Hybrid inverter', main: '10 kW', cells: ['Three', '2', '48 V or high voltage'], is: ['Hybrid', 'Three phase'] },
    ],
    guideTitle: 'Choosing an inverter',
    guide: [
      ['Single or three phase?', 'Match the electricity connection at the site. The meter or the bill shows which one it is.'],
      ['How large?', 'Close to the total kW of the panels. Many systems carry slightly more panel than inverter; the maker’s data sheet gives the limit.'],
      ['Why does the number of MPPTs matter?', 'Each MPPT handles its own set of panels. With panels facing two directions, or one part in shade, two inputs keep one side from pulling down the other.'],
      ['Can I add a battery later?', 'Only if the inverter is a hybrid. An on-grid inverter has nowhere to connect one.'],
    ],
  },
  {
    id: 'batteries', slug: 'batteries', name: 'Batteries', unit: 'units', counted: ['battery', 'batteries'],
    text: 'Storage for off-grid and hybrid systems.',
    title: 'Solar batteries: lithium and tubular | Solbright',
    description: "Lithium (LiFePO4) and tubular lead-acid batteries for off-grid and hybrid solar systems. Compare energy and voltage and ask for today's price.",
    lead: 'Compare by the energy stored. Your inverter’s battery voltage decides which ones will work.',
    mainColumn: 'Energy', columns: ['Voltage', 'Capacity', 'Usually used down to'], filters: ['Type', 'Voltage'],
    rows: [
      { id: 'bat-li-10', name: 'Lithium (LiFePO4) pack', main: '10.2 kWh', cells: ['51.2 V', '200 Ah', '10 to 20% left'], is: ['Lithium', '48 V class'] },
      { id: 'bat-li-5', name: 'Lithium (LiFePO4) pack', main: '5.1 kWh', cells: ['51.2 V', '100 Ah', '10 to 20% left'], is: ['Lithium', '48 V class'] },
      { id: 'bat-li-2', name: 'Lithium (LiFePO4) pack', main: '2.6 kWh', cells: ['25.6 V', '100 Ah', '10 to 20% left'], is: ['Lithium', '24 V class'] },
      { id: 'bat-tub-200', name: 'Tubular lead-acid', main: '2.4 kWh', cells: ['12 V', '200 Ah', 'About half left'], is: ['Tubular', '12 V'] },
      { id: 'bat-tub-150', name: 'Tubular lead-acid', main: '1.8 kWh', cells: ['12 V', '150 Ah', 'About half left'], is: ['Tubular', '12 V'] },
    ],
    guideTitle: 'Choosing a battery',
    guide: [
      ['Lithium or tubular?', 'Lithium is lighter, charges faster and lets you use more of what it stores. Tubular costs less to buy and needs its water topped up.'],
      ['How much do I need?', 'Add up the loads that must run in a cut and for how many hours. A 500 W load for four hours takes 2 kWh, before losses.'],
      ['Why does voltage matter?', 'The inverter accepts one battery voltage. Four 12 V batteries in series make a 48 V bank.'],
      ['Can old and new be mixed?', 'No. Use the same type, size and age in one bank, or the weakest battery limits the rest.'],
    ],
  },
  {
    id: 'structures', slug: 'mounting-structures', name: 'Mounting structures', unit: 'kW', counted: ['structure', 'structures'],
    text: 'Rails, legs and clamps for flat roofs, sheds and ground.',
    title: 'Solar mounting structures for roof, shed and ground | Solbright',
    description: 'Solar panel mounting structures for flat roofs, metal sheds and open ground: raised frames, low frames and mini rails. Ask Solbright for a quote by kW.',
    lead: 'Tell us the surface and the kW. The structure is counted by the kW of panels it carries.',
    mainColumn: 'Tilt', columns: ['Fixed to', 'Material', 'Space below'], filters: ['Surface'],
    rows: [
      { id: 'str-raised', name: 'Raised roof structure', main: '10–25°', cells: ['Concrete roof', 'Galvanised steel', 'Enough to walk under'], is: ['Flat roof'] },
      { id: 'str-low', name: 'Low roof structure', main: '10–25°', cells: ['Concrete roof', 'Galvanised steel', 'Low'], is: ['Flat roof'] },
      { id: 'str-mini', name: 'Mini rail with clamps', main: 'As the shed', cells: ['Metal sheet', 'Aluminium', 'None'], is: ['Metal shed'] },
      { id: 'str-long', name: 'Long rail with clamps', main: 'As the shed', cells: ['Metal sheet and purlins', 'Aluminium', 'None'], is: ['Metal shed'] },
      { id: 'str-ground', name: 'Ground structure', main: '15–28°', cells: ['Concrete footing or pile', 'Galvanised steel', 'As the site needs'], is: ['Ground'] },
    ],
    guideTitle: 'Choosing a structure',
    guide: [
      ['Raised or low?', 'A raised structure keeps the roof usable and gives bifacial panels light from behind. A low one uses less steel and catches less wind.'],
      ['Which way should it face?', 'In India panels face south. East and west also work, with somewhat less energy over the year.'],
      ['What about wind?', 'The height, the tilt and the site decide how strong the frame and footing must be. Send us the site’s location and the building’s height.'],
      ['Steel or aluminium?', 'Steel carries raised and ground structures. Aluminium rails suit metal sheds because they add little weight.'],
    ],
  },
  {
    id: 'cables', slug: 'cables', name: 'DC and AC cables', unit: 'metres', counted: ['item', 'items'],
    text: 'Solar cable, AC cable and connectors.',
    title: 'Solar DC cable, AC cable and connectors | Solbright',
    description: "Solar DC cable, armoured AC cable and panel connectors for rooftop and ground systems. Add the metres you need and ask Solbright for today's price.",
    lead: 'Add the metres you need. For DC cable, count the red and black runs separately.',
    mainColumn: 'Size', columns: ['Conductor', 'Rated for', 'Used between'], filters: ['Side'],
    rows: [
      { id: 'cab-dc-4', name: 'Solar DC cable', main: '4 sq mm', cells: ['Tinned copper', '1500 V DC', 'Panels and DC box'], is: ['DC'] },
      { id: 'cab-dc-6', name: 'Solar DC cable', main: '6 sq mm', cells: ['Tinned copper', '1500 V DC', 'Panels and DC box, longer runs'], is: ['DC'] },
      { id: 'cab-mc4', name: 'Panel connectors, male and female', main: '4–6 sq mm', unit: 'pairs', cells: ['Tinned copper', '1000 V or 1500 V DC', 'Panel to panel'], is: ['DC'] },
      { id: 'cab-ac-cu', name: 'Armoured AC cable, 4 core', main: '10 sq mm', cells: ['Copper', '1100 V AC', 'Inverter and AC box'], is: ['AC'] },
      { id: 'cab-ac-al', name: 'Armoured AC cable, 4 core', main: '16 sq mm', cells: ['Aluminium', '1100 V AC', 'AC box and meter'], is: ['AC'] },
    ],
    guideTitle: 'Choosing cable',
    guide: [
      ['4 or 6 sq mm?', 'It depends on the panel’s current and the length of the run. A longer run needs thicker cable to keep the voltage loss small.'],
      ['Why not ordinary wire on the roof?', 'Solar DC cable is made for direct sun, heat and high DC voltage. Ordinary house wire’s insulation cracks in the open.'],
      ['Copper or aluminium for AC?', 'Aluminium costs less but must be a larger size for the same current, and needs the right lugs.'],
      ['Can connector brands be mixed?', 'Avoid it. Connectors from two makers may fit together and still make a poor contact that heats up.'],
    ],
  },
  {
    id: 'protection', slug: 'protection-and-earthing', name: 'Protection and earthing', unit: 'units', counted: ['item', 'items'],
    text: 'ACDB, DCDB, surge protection, earthing and lightning arresters.',
    title: 'ACDB, DCDB, surge protection and earthing for solar | Solbright',
    description: "AC and DC distribution boxes, surge protection, earthing electrodes and lightning arresters for solar systems. Ask Solbright for today's price.",
    lead: 'The boxes, earthing and arresters that keep a system and the people near it safe.',
    mainColumn: 'Rating', columns: ['For', 'What it does'], filters: ['Kind'],
    rows: [
      { id: 'pro-dcdb', name: 'DC box (DCDB), 1 in 1 out', main: '1000 V DC', cells: ['One set of panels', 'Fuse, isolator and surge protection'], is: ['Boxes'] },
      { id: 'pro-acdb-1', name: 'AC box (ACDB), single phase', main: '32 A', cells: ['Inverters up to 5 kW', 'Breaker and surge protection'], is: ['Boxes'] },
      { id: 'pro-acdb-3', name: 'AC box (ACDB), three phase', main: '32 A', cells: ['Inverters up to 15 kW', 'Breaker and surge protection'], is: ['Boxes'] },
      { id: 'pro-earth', name: 'Earthing electrode', main: '2 m or 3 m', unit: 'sets', cells: ['Panels, inverter and arrester', 'Carries fault current to ground'], is: ['Earthing'] },
      { id: 'pro-la', name: 'Lightning arrester', main: '1 m to 3 m', unit: 'sets', cells: ['The highest point of the site', 'Takes a strike to its own earth'], is: ['Lightning'] },
    ],
    guideTitle: 'Getting protection right',
    guide: [
      ['How many earth pits?', 'Rooftop systems commonly use three: one for the panels and structure, one for the AC side and one for the lightning arrester.'],
      ['What sits in each box?', 'The DC box protects the wiring from the panels. The AC box protects the wiring from the inverter to your meter.'],
      ['Does it need surge protection?', 'Yes, on both sides. Lightning far away can still send a surge down the cables and damage the inverter.'],
      ['Who should fit it?', 'A qualified electrician. Panels are live whenever there is daylight, even with the inverter switched off.'],
    ],
  },
];
