import React from 'react';
import { useState, useMemo } from "react";
// ─── STYLES ──────────────────────────────────────────────────────────────────

const CSS = `

  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;600&display=swap');

  *{box-sizing:border-box;margin:0;padding:0;}

  body{background:#0a0c10;color:#e2e8f0;}

  ::-webkit-scrollbar{width:6px;height:6px;}

  ::-webkit-scrollbar-track{background:#0a0c10;}

  ::-webkit-scrollbar-thumb{background:#1e2433;border-radius:3px;}

  @keyframes fadeUp{from{opacity:0;transform:translateY(10px);}to{opacity:1;transform:none;}}

  @keyframes pulse{0%,100%{opacity:1;}50%{opacity:.5;}}

  @keyframes shake{0%,100%{transform:translateX(0);}20%,60%{transform:translateX(-6px);}40%,80%{transform:translateX(6px);}}

  @keyframes correct{0%{background:#16a34a22;}100%{background:transparent;}}

  .fade-up{animation:fadeUp .3s ease both;}

  .card-hover{transition:border-color .15s,transform .15s,box-shadow .15s;}

  .card-hover:hover{border-color:#f97316!important;transform:translateY(-1px);box-shadow:0 4px 20px #f9731622;}

  table{border-collapse:collapse;width:100%;}

  th{background:#111827;color:#f97316;font-size:11px;letter-spacing:.05em;text-transform:uppercase;padding:10px 14px;text-align:left;border-bottom:2px solid #1e2433;}

  td{padding:9px 14px;font-size:13px;border-bottom:1px solid #1e2433;vertical-align:top;}

  tr:last-child td{border-bottom:none;}

  tr:hover td{background:#111827;}

  .tag{display:inline-block;font-size:10px;font-weight:700;padding:2px 7px;border-radius:4px;font-family:'JetBrains Mono',monospace;letter-spacing:.05em;}

`;



// ─── DATA ─────────────────────────────────────────────────────────────────────



const EXAM_INFO = {

  L1: { questions: 85, minutes: 110, experience: "6 months", fee: "$230", passing: "~70%", updated: "March 25, 2024" },

  L2: { questions: 110, minutes: 155, experience: "24 months", fee: "$310", passing: "~70%", updated: "March 25, 2024" },

};



const CONTENT_OUTLINE = {

  L1: [

    { domain: "Installation", pct: "44–54%", color: "#f97316", tasks: [

      { id: "1.1.1", desc: "Mount and terminate peripherals (initiating and notification devices)", refs: ["NFPA 72 Ch.5, Ch.6"] },

      { id: "1.1.2", desc: "Install cabling and associated infrastructure", refs: ["NFPA 72 Ch.12", "NFPA 70 Art.760"] },

      { id: "1.1.3", desc: "Comply with job site safety requirements", refs: ["OSHA 29 CFR 1910", "OSHA 29 CFR 1926"] },

    ]},

    { domain: "Maintenance", pct: "40–50%", color: "#3b82f6", tasks: [

      { id: "1.2.1", desc: "Perform periodic testing of systems and devices", refs: ["NFPA 72 Ch.10, Table 14.4.2.2"] },

      { id: "1.2.2", desc: "Repair/replace impaired or deficient devices", refs: ["NFPA 72 §10.4"] },

    ]},

    { domain: "Submittal Prep & System Layout", pct: "1–11%", color: "#8b5cf6", tasks: [

      { id: "1.3.1", desc: "Knowledge of technical documents (plans, specs, submittals)", refs: ["NFPA 72 §4.4", "NFPA 70"] },

    ]},

  ],

  L2: [

    { domain: "Installation", pct: "30–40%", color: "#f97316", tasks: [

      { id: "2.1.1", desc: "Develop work plans based upon field conditions", refs: ["NFPA 72 §4.4"] },

      { id: "2.1.2", desc: "Install fire alarm infrastructure (circuits, pathways, raceways)", refs: ["NFPA 72 Ch.12", "NFPA 70 Art.760"] },

      { id: "2.1.3", desc: "Install fire alarm equipment (devices, control units, panels)", refs: ["NFPA 72 Ch.5, 6, 18"] },

      { id: "2.1.4", desc: "Perform system commissioning and acceptance testing", refs: ["NFPA 72 Ch.10, §14.4"] },

    ]},

    { domain: "Maintenance", pct: "25–35%", color: "#3b82f6", tasks: [

      { id: "2.2.1", desc: "Perform periodic testing of systems and devices", refs: ["NFPA 72 Table 14.4.2.2"] },

      { id: "2.2.2", desc: "Correct impairments and deficiencies", refs: ["NFPA 72 §10.7"] },

      { id: "2.2.3", desc: "Maintain documentation (records, reports, logs)", refs: ["NFPA 72 §10.6"] },

    ]},

    { domain: "Submittal Prep & System Layout", pct: "20–30%", color: "#8b5cf6", tasks: [

      { id: "2.3.1", desc: "Assemble project information for shop drawings", refs: ["NFPA 72 §4.4.6"] },

      { id: "2.3.2", desc: "Survey site conditions to verify design and layout", refs: ["NFPA 72 Ch.5"] },

      { id: "2.3.3", desc: "Prepare basic technical drawings", refs: ["NFPA 72 §4.4"] },

      { id: "2.3.4", desc: "Determine power supply and loading requirements", refs: ["NFPA 72 §4.5", "NFPA 70"] },

    ]},

    { domain: "Management & Supervision", pct: "5–15%", color: "#10b981", tasks: [

      { id: "2.4.1", desc: "Coordinate work activities with other trades and the AHJ", refs: ["NFPA 72 §4.3"] },

    ]},

  ],

};



const STUDY_TOPICS = [

  {

    id: "t1", level: "both", category: "Definitions & Fundamentals",

    title: "Key NFPA 72 Definitions",

    icon: "📖",

    content: [

      { term: "Alarm Signal", def: "A signal indicating an emergency requiring immediate action, such as a signal indicative of fire. (NFPA 72 §3.3)" },

      { term: "Alarm Verification Feature", def: "A feature to reduce unwanted alarms. Smoke detectors must confirm alarm for a minimum period (or re-alarm within a time period after reset) before being accepted as valid. (NFPA 72 §3.3)" },

      { term: "Annunciator", def: "A unit containing lamps, alphanumeric displays, or equivalent means in which each indicator provides status (alarm, supervisory, trouble) about a circuit, condition, or location." },

      { term: "Authority Having Jurisdiction (AHJ)", def: "The organization, office, or individual responsible for enforcing the requirements of a code/standard or approving equipment, installations, and procedures." },

      { term: "Class A Pathway", def: "Pathway providing continued operation during a single open or single ground fault. Uses a return path; fault can be isolated and located." },

      { term: "Class B Pathway", def: "Pathway that operates under normal conditions but a single open fault will disable the portion beyond the fault (no return path)." },

      { term: "Control Unit (FACU)", def: "Receives inputs from automatic and manual fire alarm devices; may supply power to detection devices; transfers power to notification appliances; transmits signals off-premises." },

      { term: "Initiating Device", def: "A system component that originates transmission of a change-of-state condition — e.g., smoke detector, manual fire alarm box, waterflow switch, supervisory switch." },

      { term: "Listed", def: "Equipment or materials included in a list published by an organization acceptable to the AHJ, which maintains periodic inspection of production." },

      { term: "Notification Appliance", def: "A fire alarm system component — bell, horn, speaker, strobe, text display — that provides audible, tactile, or visible outputs, or any combination." },

      { term: "Pathway", def: "Any circuit, conductor, optical fiber, radio carrier, or other means for transmitting fire alarm system information between two or more locations." },

      { term: "Supervisory Signal", def: "A signal indicating the need for action in connection with the supervision of guard tours, fire suppression systems, or equipment for the protection of life and property." },

      { term: "Trouble Signal", def: "A signal indicating a fault condition — open, ground fault, or other abnormal condition in a monitored circuit or component." },

      { term: "Zone", def: "A defined area within the protected premises to which signals are attributed. Zone size and definition varies based on system type and code requirements." },

      { term: "Alarm Notification Appliance Circuit (NAC)", def: "The circuit to which notification appliances (horns, strobes) are connected. Must be monitored for integrity and supplied with adequate power." },

      { term: "Signaling Line Circuit (SLC)", def: "A circuit or path between any combination of circuit interfaces, control units, or transmitters over which multiple system input/output signals are carried." },

    ]

  },

  {

    id: "t2", level: "both", category: "Initiating Devices",

    title: "Heat Detectors — Types, Rules & Spacing",

    icon: "🌡️",

    content: [

      { term: "Fixed-Temperature Detector", def: "Activates when element reaches a set temperature. Used where ambient may approach but won't exceed the set point minus safety margin. Common ratings: 135°F (57°C), 190°F (88°C), 200°F (93°C)." },

      { term: "Rate-of-Rise (ROR) Detector", def: "Activates when temperature rises more than 15°F (8.3°C) per minute. NOT suitable where temp normally rises faster (near HVAC, loading docks, direct sunlight)." },

      { term: "Combination Heat Detector", def: "Contains both fixed-temperature and rate-of-rise elements. Responds to whichever threshold is met first." },

      { term: "Listed Spacing", def: "Maximum coverage area listed by the manufacturer. Typical: 900 sq ft (50 ft × 50 ft spacing). Spacing MUST be reduced for high ceilings." },

      { term: "Ceiling Height Correction", def: "For ceilings above 10 ft (3.0 m), spacing must be reduced per NFPA 72 Table 17.6.3.1.1. The higher the ceiling, the more correction required." },

      { term: "Obstruction Rule", def: "Beams or joists >4 in. (100 mm) deep may obstruct heat flow. Detectors may need to be placed in each beam pocket if beams are >8 in. deep AND beam spacing >3 ft." },

      { term: "Cold Storage / High-Heat Area", def: "Fixed-temp must be used when ambient consistently exceeds 100°F (38°C). ROR alone is not appropriate." },

      { term: "Maximum Spacing", def: "No single heat detector shall cover more area than its listed spacing allows. Between detectors: ≤ listed spacing. Wall-to-detector: ≤ ½ listed spacing." },

    ]

  },

  {

    id: "t3", level: "both", category: "Initiating Devices",

    title: "Smoke Detectors — Placement, Types & Rules",

    icon: "💨",

    content: [

      { term: "Ionization Smoke Detector", def: "Responds to invisible products of combustion (fast-flaming fires). Contains a small radioactive source. AVOID near steam, high humidity, excessive dust, or where temps fall outside 32–100°F (0–38°C)." },

      { term: "Photoelectric Smoke Detector", def: "Uses a light beam and sensor to detect light-scattering particles from smoldering fires. Generally better for slow smoldering fires. Also avoid extreme humidity/dust." },

      { term: "Maximum Spacing", def: "Smoke detectors: not to exceed 30 ft (9.1 m) on center in any direction on a smooth ceiling. Wall to first detector: ≤ 15 ft (4.6 m). (NFPA 72 §17.7.3.2.3)" },

      { term: "High Ceiling Correction", def: "Smoke detectors must be reduced in spacing for ceilings above 10 ft. Smoke stratification is a concern above 10 ft. Engineering evaluation required above 30 ft." },

      { term: "Dead-Air Spaces", def: "Avoid installing in 4-in. (100 mm) corners where walls/ceilings meet — dead air prevents smoke from reaching the detector. Stay 4 in. from all corners." },

      { term: "Peaked / Cathedral Ceilings", def: "Detectors within 36 in. (900 mm) of the peak are acceptable. The first detector from the peak within 36 in., then normal spacing below." },

      { term: "Near HVAC Diffusers", def: "Do not place within 36 in. (900 mm) of air supply diffusers. Dilution of smoke can prevent detection." },

      { term: "Duct Smoke Detectors", def: "Installed in HVAC ducts to detect smoke in the airstream. NOT a substitute for open area protection. Must span full duct width. Listed for the air velocity present." },

      { term: "CO / Combination Detectors", def: "Carbon monoxide detectors may be combined with smoke. Must meet standards for both. CO only detectors are not fire alarm devices unless listed as such." },

      { term: "Elevator Lobbies", def: "Smoke detectors in elevator lobbies must be within 21 ft (6.4 m) of each elevator door, within 60 in. (1.5 m) of the elevator door per NFPA 72 §21.6." },

    ]

  },

  {

    id: "t4", level: "both", category: "Initiating Devices",

    title: "Manual Pull Stations & Supervisory Devices",

    icon: "🔴",

    content: [

      { term: "Manual Fire Alarm Box Location", def: "Within 5 ft (1.5 m) of each exit door opening, on the same side as the exit door handle. On EACH floor, at each exit. (NFPA 72 §17.14.3.1)" },

      { term: "Mounting Height", def: "Operable part of manual box: NOT LESS than 42 in. (1.07 m) and NOT MORE than 54 in. (1.37 m) from the floor. (NFPA 72 §17.14.8)" },

      { term: "Accessibility", def: "All manual fire alarm boxes must be accessible, unobstructed, and visible. Cannot be locked except where guarded." },

      { term: "Double-Action Pull Stations", def: "Some jurisdictions allow double-action (pull + rotate, pull + lift) to reduce unwanted alarms. AHJ must approve." },

      { term: "Valve Supervisory Switch", def: "Required on ALL valves controlling water supply to sprinkler/standpipe systems. Generates a supervisory signal (yellow) when valve moves from full-open." },

      { term: "Tamper Switch", def: "Same as valve supervisory switch. Within 2 full turns of full open — supervisory. If more than 2 turns from full open — supervisory. Full closed = supervisory (not alarm)." },

      { term: "Low Air Supervisory (Dry Pipe)", def: "Monitors air/nitrogen pressure in dry pipe systems. Signals when pressure drops below set point." },

      { term: "Low Water Level / Temperature", def: "Supervisory devices for wet-pipe antifreeze loops or preaction systems monitoring fluid levels and freezing conditions." },

    ]

  },

  {

    id: "t5", level: "both", category: "Notification Appliances",

    title: "Audible Appliances — dB Levels & Rules",

    icon: "🔊",

    content: [

      { term: "Minimum dB Level (General)", def: "At least 15 dB above the average ambient sound level OR 5 dB above the maximum sound level of 60-second duration, whichever is greater. (NFPA 72 §18.4.3)" },

      { term: "Minimum dB — Sleeping Areas", def: "75 dBA at the pillow in sleeping areas. This often requires audible appliances to be inside the room. (NFPA 72 §18.4.3.2)" },

      { term: "Maximum dB Level", def: "Sound pressure level shall not exceed 110 dBA at the minimum hearing distance. Protects hearing. (NFPA 72 §18.4.3)" },

      { term: "Temporal Pattern 3-3-3", def: "The standard emergency evacuation signal. Three pulses ON (0.5 sec on, 0.5 sec off) then 1.5 sec pause, repeating. Required per ANSI S3.41 / NFPA 72 §18.4.2." },

      { term: "Low Frequency (520 Hz)", def: "Required in sleeping areas of Group R occupancies. A square-wave signal at 520 Hz (±10%) is more effective at waking sleeping occupants than higher-frequency signals. (NFPA 72 §18.4.5.1)" },

      { term: "Mounting Height — Audible", def: "Audible appliances on walls should have the center of the appliance at or above 90 in. (2.3 m) AFF OR within 6 in. of the ceiling." },

      { term: "Public Mode vs. Private Mode", def: "Public mode: alerting occupants who are NOT in a life safety-critical area. Private mode: alerting only trained personnel. Different dB minimums apply." },

    ]

  },

  {

    id: "t6", level: "both", category: "Notification Appliances",

    title: "Visible Appliances — Strobes, cd Levels & Sync",

    icon: "⚡",

    content: [

      { term: "Flash Rate", def: "1 to 2 flashes per second (1–2 Hz). No faster, no slower. Maintains effectiveness and avoids photosensitive epilepsy risk. (NFPA 72 §18.5.4.2)" },

      { term: "Effective Intensity", def: "Listed intensity (cd) must match room dimensions. Strobes are rated for specific room sizes. Example: a 15 cd strobe covers a 20 × 20 ft room; 95 cd covers up to 50 × 50 ft. (Table 18.5.4.3.1(a))" },

      { term: "Sleeping Area Strobe", def: "Minimum 110 cd in sleeping areas. Must be within 16 ft (4.9 m) of pillow. Intensity measured at pillow height." },

      { term: "Synchronization", def: "All strobes in the same room OR within the same field of view SHALL be synchronized. Multiple unsynchronized strobes increase seizure risk. (NFPA 72 §18.5.4.6)" },

      { term: "Strobe Mounting Height", def: "80 in. (2.03 m) to 96 in. (2.44 m) AFF (above finished floor), or within 6 in. of the ceiling if ceiling is lower than 80 in." },

      { term: "Corridor Coverage", def: "Corridors not exceeding 20 ft (6.1 m) wide: One strobe every 100 ft (30 m), centered so visible from any point. (NFPA 72 §18.5.5.6)" },

      { term: "Room Strobe Coverage", def: "One strobe covers a room up to its listed room size. Larger rooms require multiple strobes or higher intensity. Avoid placing more than 2 in. from the listed room dimension maximum." },

      { term: "Wall vs. Ceiling Mount", def: "Wall-mount strobes are most common. Ceiling-mount strobes have separate intensity requirements and are evaluated from below at floor level." },

    ]

  },

  {

    id: "t7", level: "both", category: "Power Supplies",

    title: "Primary & Secondary Power",

    icon: "⚡",

    content: [

      { term: "Primary Power Supply", def: "Must be from a reliable source — typically a dedicated branch circuit from the building's electrical panel. Must be labeled 'FIRE ALARM' at the panel. (NFPA 72 §10.5)" },

      { term: "Secondary Power (Backup)", def: "Must power the system for: 24 hours in normal (standby) condition, THEN 5 minutes of alarm notification appliances (full load). (NFPA 72 §10.5.7.2)" },

      { term: "High Rise Buildings", def: "Secondary power must supply 24 hours standby + 15 minutes of full alarm load in high-rise applications." },

      { term: "Battery Types Permitted", def: "Sealed lead-acid (SLA/VRLA), nickel-cadmium (NiCd), and other listed battery types. Most common: sealed lead-acid." },

      { term: "Battery Testing", def: "Batteries must be tested quarterly per NFPA 72 Table 14.4.2.2. Load test annually. Replace batteries per manufacturer but generally every 3–5 years." },

      { term: "Voltage Drop", def: "The FACU must maintain minimum operating voltage at all devices under full load. Voltage drop calculations: Vdrop = I × R (where R = wire resistance). Keep within listed device minimums." },

      { term: "NAC Power Calculation", def: "Total NAC current draw = sum of all notification appliance currents on the circuit. Must not exceed power supply rating. Include supervisory current + alarm current separately." },

      { term: "Engine-Driven Generator", def: "May serve as secondary power for large systems IF generator starts within 10 seconds of power failure. Must be listed. Battery still required for control unit." },

    ]

  },

  {

    id: "t8", level: "both", category: "Circuits & Pathways",

    title: "Pathway Classes A, B, C, D, E, N",

    icon: "🔌",

    content: [

      { term: "Class A", def: "Uses a return path (loop). Remains operable through a single open fault or single ground fault. Alarm signals still transmitted past the fault. High reliability. (NFPA 72 §12.3)" },

      { term: "Class B", def: "No return path. A single open fault disables all devices beyond the break. A ground fault triggers a trouble signal but may not disable transmission. (NFPA 72 §12.3)" },

      { term: "Class C", def: "Performance-based classification. Used for systems where specific reliability is demonstrated by engineering analysis rather than wiring configuration." },

      { term: "Class D", def: "Used for single station alarm interconnections. Limited application." },

      { term: "Class E", def: "Used for low-power radio (wireless) systems. Must meet specified performance levels." },

      { term: "Class N", def: "No performance requirements for fault tolerance. Used for auxiliary functions that do not affect life safety signaling." },

      { term: "Pathway Survivability Level 0", def: "No survivability required. Standard wiring." },

      { term: "Pathway Survivability Level 1", def: "Pathways must be in metal conduit, ceramic-jacketed cable, or concrete encasement." },

      { term: "Pathway Survivability Level 2", def: "2-hour fire-rated circuit integrity (CI) cable OR 2-hour rated enclosure." },

      { term: "Pathway Survivability Level 3", def: "2-hour fire-rated CI cable PLUS a redundant path or additional protection." },

      { term: "NFPA 70 Art. 760", def: "National Electrical Code article covering fire alarm wiring. Defines power-limited (PLFA) and non-power-limited (NPLFA) circuits and their installation requirements." },

      { term: "End-of-Line (EOL) Device", def: "A resistor (or other component) installed at the end of a Class B circuit to allow the control panel to monitor circuit integrity. Removal or open = trouble signal. Short = trouble signal." },

    ]

  },

  {

    id: "t9", level: "both", category: "Inspection, Testing & Maintenance",

    title: "Testing Frequencies — ITM Table",

    icon: "📋",

    content: [

      { term: "Control Equipment / FACU", def: "Visual inspection: monthly. Functional test: annually. (NFPA 72 Table 14.3.1 / Table 14.4.2.2)" },

      { term: "Batteries — Lead-Acid", def: "Visual inspection: monthly. Discharge test: annually. Replace: every 3–5 years or per manufacturer. Quarterly: voltage and charger test." },

      { term: "Smoke Detectors", def: "Visual: quarterly. Functional (sensitivity) test: annually OR every other year if using automatic self-test. (NFPA 72 Table 14.4.2.2)" },

      { term: "Heat Detectors", def: "Visual: quarterly. Functional test: annually. Listed detectors: test per manufacturer — typically blow-dryer/heat gun for fixed-temp or heat gun for ROR." },

      { term: "Manual Pull Stations", def: "Visual: monthly. Functional test: annually. Test by actual operation or per manufacturer method (key test or mechanical activation)." },

      { term: "Waterflow Switches", def: "Visual: quarterly. Flow test: quarterly (trip test). Retard period should be 30–90 seconds." },

      { term: "Valve Supervisory Switches", def: "Visual: monthly (check that valve is open). Functional test: annually (close valve partially, confirm supervisory signal)." },

      { term: "Notification Appliances", def: "Visual: monthly. Functional test: annually. Measure dBA with calibrated sound level meter. Test strobe sync." },

      { term: "Duct Smoke Detectors", def: "Visual: monthly. Functional test: annually. Must be tested using listed aerosol or manufacturer-approved method — NOT by blowing smoke into the tube." },

      { term: "Initiating Device Circuits", def: "Test circuit integrity: annually. Verify EOL, Class A loop function, and Class B open/ground detection." },

      { term: "Remote Annunciators", def: "Visual: monthly. Functional test: annually (activate a device and verify correct annunciation of type and location)." },

      { term: "Elevator Recall", def: "Test annually. Activate smoke detector in elevator lobby or machine room and confirm correct car recall to main floor." },

      { term: "Door Releasing Devices", def: "Visual: monthly. Functional test: annually. Confirm door closes fully and latches on alarm." },

      { term: "Emergency Voice (EVAC)", def: "Functional test: annually. Test all amplifiers, speakers, and microphones. Intelligibility test (STIPA) as required." },

    ]

  },

  {

    id: "t10", level: "L2", category: "Acceptance Testing & Commissioning",

    title: "Acceptance Testing Requirements",

    icon: "✅",

    content: [

      { term: "100% Device Testing", def: "All initiating devices, notification appliances, and ancillary functions must be tested at 100% during initial acceptance testing. No sampling allowed." },

      { term: "Record of Completion", def: "Must be prepared and provided to owner. Includes system description, as-built drawings, device list, battery calculations, and test results. (NFPA 72 §7.8)" },

      { term: "Notification Before Testing", def: "Owner, AHJ, fire department, and monitoring company must be notified before testing. Prevents false dispatch." },

      { term: "Alarm Signal Timing", def: "From device activation to alarm signal at the FACU: within 10 seconds. From FACU to supervising station: within 90 seconds." },

      { term: "Sensitivity Testing", def: "Smoke detector sensitivity must be within listed range (typically ±1% obs/ft). Test with calibrated aerosol or smoke box. (NFPA 72 §14.4.9.4)" },

      { term: "Waterflow Test", def: "Open the inspector's test connection (ITC) — must produce alarm within 90 seconds of water flow. Retard device must not mask genuine alarms." },

      { term: "NAC Voltage Test", def: "Measure voltage at the last device on the NAC under full alarm load. Must meet minimum rated operating voltage for the appliance. Check volt drop calcs." },

      { term: "Trouble Signal Test", def: "Open each circuit, confirm trouble signal at FACU within 200 seconds. Restore circuit, confirm restoral signal." },

      { term: "Secondary Power Test", def: "Disconnect primary power. System must transfer to secondary within 30 seconds. Verify system operates normally." },

      { term: "Voice Intelligibility (STI/STIPA)", def: "For voice/EVAC systems: measure STI using STIPA method. Minimum score: 0.45 (acceptable intelligibility). Measure at 1 location per 1000 sq ft." },

      { term: "Ground Fault Test", def: "Ground a wire on each circuit. Confirm trouble signal at FACU. Restore and confirm clearance." },

    ]

  },

  {

    id: "t11", level: "L2", category: "System Layout & Shop Drawings",

    title: "Shop Drawing Preparation & Submittal",

    icon: "📐",

    content: [

      { term: "Shop Drawings Contents", def: "Floor plans showing device locations, wiring diagrams, riser diagram, battery calculations, voltage drop calculations, device schedules, and sequence of operations matrix." },

      { term: "Riser Diagram", def: "Shows all major system components, wiring classes, pathway types, floor-by-floor layout, and connection to supervising station." },

      { term: "Device Schedule", def: "Lists every device: type, model, address, zone, circuit, and special function. Required for acceptance and ITM." },

      { term: "Sequence of Operations", def: "A matrix showing what each input (alarm, supervisory, trouble) causes each output (notification, shutdown, release, recall) to do." },

      { term: "Battery Calculation", def: "Standby current × 24 hours + alarm current × (5 min / 60) = Amp-hours required. Multiply by 1.2 safety factor. Select battery ≥ calculated AH." },

      { term: "Voltage Drop Calculation", def: "Vdrop = 2 × Length × I × R/1000 (for copper wire). Use CM (circular mils) or wire resistance tables. Ensure voltage at last device ≥ minimum listed voltage." },

      { term: "Point-to-Point Wiring Diagram", def: "Shows actual wire runs, terminal connections, and device wiring. Used by installers and service techs." },

      { term: "As-Built Drawings", def: "Final drawings reflecting actual installation. Must be provided to owner at project close-out. (NFPA 72 §7.8.2)" },

    ]

  },

  {

    id: "t12", level: "both", category: "Supervising Stations",

    title: "Central, Remote & Proprietary Stations",

    icon: "📡",

    content: [

      { term: "Central Station", def: "Listed facility receiving signals. Must retransmit alarms to fire department within 90 seconds. Provides runner service within 2 hours. (NFPA 72 §26.4)" },

      { term: "Remote Supervising Station", def: "Operator on duty at all times. Retransmit alarm to fire department within 90 seconds. May not provide runner service." },

      { term: "Proprietary Supervising Station", def: "Owned and operated by the property owner. Operator on duty 24/7. Must retransmit to fire department within 90 seconds." },

      { term: "Local Energy System", def: "Alarm is sounded at the protected premises only. No connection to off-premises station." },

      { term: "Alarm Retransmit Time", def: "Alarm → fire department: within 90 seconds. Supervisory signal notification: within 200 seconds. Trouble signal notification: within 200 seconds." },

      { term: "DACT (Digital Alarm Communicator Transmitter)", def: "Communicates via telephone lines to the Digital Alarm Communicator Receiver (DACR). Must have TWO separate telephone lines. Polls receiver within 24-hour intervals." },

      { term: "Record Retention", def: "Supervising station must retain records of all signals for minimum 1 year. Protected premises records: life of system." },

    ]

  },

  {

    id: "t13", level: "both", category: "Elevator Recall & Special Systems",

    title: "Elevator Recall, Duct Detectors & Door Release",

    icon: "🛗",

    content: [

      { term: "Elevator Recall — Phase 1", def: "Initiated by smoke detectors in elevator lobbies, elevator machine rooms, or elevator hoistways. Cars return to main floor (or alternate floor if main is compromised). Doors open and stay open." },

      { term: "Lobby Detector Location", def: "Within 21 ft (6.4 m) horizontally from the centerline of elevator doors. Within 60 in. (1.5 m) vertically measured from the top of elevator door to centerline of detector." },

      { term: "Machine Room Detector", def: "Any smoke detector in the machine room initiates recall of ALL cars served by that machine room." },

      { term: "Shunt Trip / Disconnecting Power", def: "If smoke is detected in the hoistway, elevator power may be disconnected (shunt trip). Coordinate with elevator code (ASME A17.1)." },

      { term: "Duct Detector — Function", def: "Detects smoke in HVAC airstream and shuts down air handler. Prevents smoke from being distributed through the building. NOT a replacement for open area detectors." },

      { term: "Duct Detector — Placement", def: "On the supply side downstream of filters and air handling equipment. Also on return air side in certain applications. Sampling tube must span the full duct width." },

      { term: "Door Holder / Release", def: "Magnetic door holders keep doors open during normal operation. On alarm, they de-energize and doors close (spring-loaded). Tested annually — door must close and latch fully." },

      { term: "Smoke Door Release", def: "Smoke detectors at smoke doors initiate door release for that zone only. These are supervisory or ancillary devices, not always primary alarm initiators." },

      { term: "Suppression System Interface", def: "Fire alarm may interface with clean agent, pre-action sprinkler, or other suppression systems. Alarm condition initiates pre-discharge warning (abort functionality may be provided)." },

    ]

  },

  {

    id: "t14", level: "both", category: "Electricity Fundamentals",

    title: "Ohm's Law, Circuits & Basic Electricity",

    icon: "⚡",

    content: [

      { term: "Ohm's Law", def: "V = I × R. Voltage (volts) = Current (amps) × Resistance (ohms). The foundation of all electrical calculations on the NICET exam." },

      { term: "Power Formula", def: "P = V × I (watts = volts × amps). Also P = I² × R or P = V²/R." },

      { term: "Series Circuit", def: "Components connected end-to-end. Same current flows through all. Total resistance = R1 + R2 + R3... Failure of one opens entire circuit." },

      { term: "Parallel Circuit", def: "Components connected across same voltage. Voltage across all branches is equal. Total resistance is LESS than smallest branch. Failure of one branch does not stop others." },

      { term: "Wire Resistance", def: "Resistance increases with length and decreases with wire gauge (larger gauge = lower resistance). Use wire tables (AWG). 12 AWG copper ≈ 1.588 Ω/1000 ft." },

      { term: "Voltage Drop Formula", def: "Vdrop = 2 × L × R/1000 × I. Where L = one-way length in feet, R = resistance/1000 ft from wire table, I = current in amps. Multiply length by 2 for round trip." },

      { term: "Circular Mils (CM)", def: "Unit of wire cross-section area. Larger CM = larger wire = lower resistance. Used in resistance calculations. CM = diameter in mils squared." },

      { term: "Ground Fault", def: "Unintentional connection of a conductor to ground. In fire alarm systems: causes a trouble signal. Class A: system continues to operate. Class B: portion beyond fault may fail." },

      { term: "Short Circuit", def: "Unintentional low-resistance connection between conductors. Causes high current, blown fuse/tripped breaker. Always causes trouble signal in fire alarm circuits." },

    ]

  },

  {

    id: "t15", level: "L2", category: "Codes & Standards",

    title: "Key Code References for Level II",

    icon: "📚",

    content: [

      { term: "NFPA 72 (2022 ed.)", def: "National Fire Alarm and Signaling Code. Primary reference for the NICET FAS exam. Covers system design, installation, testing, and maintenance." },

      { term: "NFPA 70 — Art. 760", def: "National Electrical Code — Fire Alarm Systems. Covers PLFA (power-limited) and NPLFA (non-power-limited) wiring requirements, raceways, and cable types." },

      { term: "NFPA 70 — Art. 300", def: "General wiring methods. Mechanical protection, wiring in spaces, securing and supporting conductors." },

      { term: "NFPA 70 — Art. 110", def: "Requirements for electrical installations. Working clearances around electrical equipment (30 in. wide × 36 in. deep minimum for panels)." },

      { term: "NFPA 101", def: "Life Safety Code. Occupancy requirements for fire alarm systems — which occupancies require what type of system. Referenced by NFPA 72." },

      { term: "NFPA 13", def: "Standard for Installation of Sprinkler Systems. Relevant for waterflow alarm devices and suppression interfaces." },

      { term: "NFPA 25", def: "Inspection, Testing, and Maintenance of Water-Based Fire Protection Systems. Referenced for waterflow device testing procedures." },

      { term: "ASME A17.1", def: "Safety Code for Elevators and Escalators. Referenced for elevator recall and shunt trip requirements." },

      { term: "IBC (International Building Code)", def: "May be referenced by AHJ for occupancy classification and fire alarm system requirements in specific building types." },

      { term: "UL 268", def: "Standard for Smoke Detectors for Fire Alarm Systems. Device listing standard." },

      { term: "UL 521", def: "Standard for Heat Detectors for Fire Protective Signaling Systems." },

      { term: "UL 864", def: "Standard for Control Units and Accessories for Fire Alarm Systems. Panel listing standard." },

    ]

  },

  {

    id: "t16", level: "both", category: "Job Safety",

    title: "Jobsite Safety — OSHA & Best Practices",

    icon: "🦺",

    content: [

      { term: "OSHA 29 CFR 1910", def: "General industry safety standards. Applies to maintenance and service work in occupied facilities." },

      { term: "OSHA 29 CFR 1926", def: "Construction safety standards. Applies to new installation on construction sites. Covers fall protection, electrical safety, PPE." },

      { term: "Lockout/Tagout (LOTO)", def: "De-energize and lock out circuits before working on them. Tag with name and reason. Verify de-energized with meter. (29 CFR 1910.147)" },

      { term: "Arc Flash", def: "Electrical arc flash hazard when working near energized equipment. Requires appropriate PPE (face shield, arc-rated clothing) and arc flash analysis." },

      { term: "Fall Protection", def: "Required at heights of 4 ft (general industry) or 6 ft (construction). Use ladders properly, inspect before use. Never overreach." },

      { term: "Confined Space", def: "Spaces requiring a permit to enter — limited access, not designed for continuous occupancy. Require atmospheric testing before entry. (29 CFR 1910.146)" },

      { term: "PPE Minimum (Fire Alarm)", def: "Safety glasses, appropriate footwear (closed-toe), hard hat on construction sites, gloves for wire pulling." },

      { term: "Impairment Procedures", def: "When taking a fire alarm system out of service: notify AHJ, owner, and monitoring company. Post impairment tags. Implement fire watch if required by AHJ." },

    ]

  },

];



const FLASHCARD_SETS = [

  { id: "f1", level: "L1", title: "L1 Core Definitions", cards: [

    { q: "What is the maximum spacing for smoke detectors on a smooth ceiling?", a: "30 ft (9.1 m) on center. Wall to first detector: no more than 15 ft (4.6 m). (NFPA 72 §17.7.3.2.3)" },

    { q: "What is the required mounting height for a manual pull station?", a: "42 in. (1.07 m) minimum to 54 in. (1.37 m) maximum from the floor, measured to the operable part. (NFPA 72 §17.14.8)" },

    { q: "How far from an exit door must a manual pull station be located?", a: "Within 5 ft (1.5 m) of the exit door opening, on the latch side. (NFPA 72 §17.14.3.1)" },

    { q: "What is the standard emergency evacuation signal temporal pattern?", a: "Temporal Code 3-3-3: three pulses ON (0.5 sec on / 0.5 sec off), then 1.5 sec off, repeating continuously. (ANSI S3.41)" },

    { q: "What is the minimum dB level required in sleeping areas?", a: "75 dBA at pillow level. (NFPA 72 §18.4.3.2)" },

    { q: "What is the minimum secondary power standby time for a fire alarm system?", a: "24 hours in standby (normal) mode, followed by 5 minutes of full alarm load. (NFPA 72 §10.5.7.2)" },

    { q: "What does a Class A signaling pathway provide that Class B does not?", a: "Class A provides continued operation during a single open fault or single ground fault via a return path. Class B loses devices beyond the fault on an open." },

    { q: "What is the low-frequency requirement for sleeping area notification?", a: "520 Hz (±10%) square wave signal required in sleeping areas per NFPA 72 §18.4.5.1." },

    { q: "How often must smoke detectors be functionally tested?", a: "Annually (or every other year if using listed automatic self-test per NFPA 72 Table 14.4.2.2)." },

    { q: "What is the maximum temperature range for a standard smoke detector?", a: "32°F to 100°F (0°C to 38°C). Outside this range, use a heat detector." },

    { q: "What happens to devices beyond an open fault on a Class B NAC?", a: "They are disabled — no notification from those appliances. The panel shows a trouble signal." },

    { q: "What signal type does a tampered (partially closed) sprinkler valve generate?", a: "A supervisory signal (yellow) — not an alarm. It indicates a maintenance condition." },

    { q: "How close to a corner (wall-ceiling intersection) can a smoke detector be placed?", a: "Not within 4 in. (100 mm) of a corner. Dead air space prevents smoke from reaching the detector." },

    { q: "What is a rate-of-rise heat detector and when should it NOT be used?", a: "Responds to temperature rising faster than 15°F (8.3°C) per minute. NOT where temperature normally rises rapidly — near loading docks, HVAC, direct sunlight." },

    { q: "What is the purpose of an End-of-Line (EOL) device?", a: "Installed at end of a Class B circuit to allow monitoring of circuit integrity. An open or short circuit changes the resistance, triggering a trouble signal at the panel." },

  ]},

  { id: "f2", level: "L2", title: "L2 Advanced Concepts", cards: [

    { q: "What must be included in a battery calculation for a fire alarm system?", a: "Standby current × 24 hours + alarm current × (5÷60) hours = AH required. Multiply by 1.2 safety factor. Select battery ≥ this AH value." },

    { q: "What is the formula for voltage drop in a fire alarm circuit?", a: "Vdrop = 2 × Length(ft) × Resistance(Ω/1000ft) × Current(A) ÷ 1000. Multiply length by 2 for the round trip (hot and return wire)." },

    { q: "What must be tested at 100% during acceptance testing?", a: "Every initiating device, every notification appliance, every ancillary function, and every circuit. No sampling — 100% of all devices. (NFPA 72 §14.4)" },

    { q: "What is the maximum time for alarm signal transmission to the supervising station?", a: "90 seconds from alarm initiation at the protected premises. (NFPA 72 §26.6.3)" },

    { q: "What does STI/STIPA measure and what is the minimum acceptable score?", a: "Speech Transmission Index — measures voice intelligibility. Minimum STI of 0.45 required for voice evacuation systems. (NFPA 72 §24.4.2)" },

    { q: "What smoke detectors initiate elevator recall Phase 1?", a: "Smoke detectors in elevator lobbies, elevator machine rooms, and elevator hoistways (if provided). Car returns to main floor (or alternate)." },

    { q: "Where must a smoke detector be placed relative to elevator doors for recall?", a: "Within 21 ft (6.4 m) horizontally from elevator door centerline and within 60 in. (1.5 m) vertically from top of door. (NFPA 72 §21.6)" },

    { q: "What are two separate NFPA 70 articles critical for fire alarm wiring?", a: "Article 760 (Fire Alarm Systems — PLFA and NPLFA wiring) and Article 300 (General wiring methods, protection, and support)." },

    { q: "When must a trouble signal be transmitted from the FACU?", a: "Within 200 seconds of the fault occurring. (NFPA 72 §10.12)" },

    { q: "What information must appear on record of completion documents?", a: "System description, device list with addresses, as-built drawings, battery calculations, voltage drop calculations, test results, and date/signature of installing technician." },

    { q: "What is the minimum working clearance in front of a fire alarm control panel?", a: "36 in. (900 mm) in depth, 30 in. (762 mm) wide, 6.5 ft (2.0 m) height. Per NFPA 70 §110.26." },

    { q: "What is a DACT and what is its backup communication requirement?", a: "Digital Alarm Communicator Transmitter. Must be connected to TWO separate telephone lines/paths. If one fails, it uses the second. Polls DACR within 24 hours." },

    { q: "How is a dry-pipe waterflow alarm tested?", a: "Open the inspector's test connection (ITC) at the end of the most remote branch line. Flow should produce alarm at FACU within 90 seconds." },

    { q: "What is pathway survivability Level 2?", a: "2-hour fire-rated circuit integrity (CI) cable OR pathway routed through a 2-hour fire-rated enclosure/construction. (NFPA 72 §12.4)" },

    { q: "What NFPA document governs elevator recall requirements in coordination with ASME?", a: "NFPA 72 Chapter 21 and ASME A17.1 (Safety Code for Elevators). They must be read together for complete elevator interface requirements." },

  ]},

  { id: "f3", level: "both", title: "Exam Quick-Fire Facts", cards: [

    { q: "NICET Level 1 exam: how many questions and how long?", a: "85 questions, 110 minutes. Passing is approximately 70%. Updated March 25, 2024 based on NFPA 72 2022." },

    { q: "NICET Level 2 exam: how many questions and how long?", a: "110 questions, 155 minutes. Minimum 24 months field experience required." },

    { q: "What are strobe flash rate limits?", a: "1 to 2 flashes per second (1–2 Hz). No faster, no slower." },

    { q: "Minimum strobe intensity in sleeping areas?", a: "110 cd, within 16 ft (4.9 m) of the pillow." },

    { q: "What is the maximum retard time for a waterflow alarm initiating device?", a: "90 seconds. Retard prevents unwanted alarms from pressure surges but must not delay a genuine alarm beyond 90 seconds." },

    { q: "What color indicator identifies a trouble signal on a fire alarm panel?", a: "Yellow (amber). Alarm = red. Supervisory = yellow (sometimes separate). Trouble = yellow." },

    { q: "What is the minimum audible alarm level above ambient sound?", a: "15 dB above average ambient OR 5 dB above maximum 60-second ambient level — whichever is greater." },

    { q: "How far from an HVAC air supply diffuser must a smoke detector be placed?", a: "At least 36 in. (900 mm) away from any air supply diffuser." },

    { q: "What must be done before taking a fire alarm system offline for service?", a: "Notify: building owner, AHJ, monitoring station (supervising station). Post impairment tag. Consider/implement fire watch." },

    { q: "What is Ohm's Law?", a: "V = I × R (Voltage = Current × Resistance). Essential for voltage drop and circuit calculations on the exam." },

    { q: "What AWG wire is most commonly used for fire alarm signaling circuits?", a: "18 AWG is minimum for most fire alarm circuits. 14 AWG or 12 AWG used for notification appliance circuits with higher current." },

    { q: "What does a ground fault on a Class A circuit do?", a: "Generates a trouble signal but the system CONTINUES TO OPERATE — signals still transmit via the return path." },

  ]},

];



const PRACTICE_QUESTIONS = [



  // ── SMOKE DETECTORS ──────────────────────────────────────────────────────

  { id:"q1", level:"L1", domain:"Smoke Detectors", difficulty:"Basic",

    q:"What is the maximum spacing allowed between smoke detectors on a smooth, flat ceiling?",

    options:["20 ft (6.1 m) on center","30 ft (9.1 m) on center","40 ft (12.2 m) on center","50 ft (15.2 m) on center"],

    answer:1, ref:"NFPA 72 §29.8.3.4",

    explanation:"Smoke detectors on a smooth flat ceiling shall not exceed 30 ft (9.1 m) spacing on center. Wall-to-first-detector maximum is 15 ft (4.6 m) — half the maximum spacing."

  },

  { id:"q2", level:"L1", domain:"Smoke Detectors", difficulty:"Basic",

    q:"The maximum distance from a wall to the nearest smoke detector on a smooth ceiling is:",

    options:["10 ft (3.0 m)","15 ft (4.6 m)","20 ft (6.1 m)","30 ft (9.1 m)"],

    answer:1, ref:"NFPA 72 §29.8.3.4",

    explanation:"The wall-to-first-detector distance is one-half the maximum detector spacing. Since maximum spacing is 30 ft, the maximum wall distance is 15 ft (4.6 m)."

  },

  { id:"q3", level:"L1", domain:"Smoke Detectors", difficulty:"Basic",

    q:"Smoke detectors shall NOT be installed within how many inches of a wall-ceiling corner?",

    options:["2 in. (51 mm)","4 in. (100 mm)","6 in. (150 mm)","12 in. (305 mm)"],

    answer:1, ref:"NFPA 72 §29.8.3.5",

    explanation:"NFPA 72 §29.8.3.5 prohibits detector installation within 4 in. (100 mm) of any wall-ceiling corner due to dead-air pockets that prevent smoke from reaching the sensor."

  },

  { id:"q4", level:"L1", domain:"Smoke Detectors", difficulty:"Basic",

    q:"How far must a smoke detector be from an HVAC air supply diffuser?",

    options:["12 in. (305 mm)","24 in. (610 mm)","36 in. (915 mm)","48 in. (1.22 m)"],

    answer:2, ref:"NFPA 72 §29.8.3.7",

    explanation:"NFPA 72 §29.8.3.7 requires smoke detectors to be at least 36 in. (915 mm) from air supply diffusers. Airflow dilutes smoke and can prevent activation."

  },

  { id:"q5", level:"L1", domain:"Smoke Detectors", difficulty:"Intermediate",

    q:"On a peaked ceiling, the first smoke detector from the peak must be located within:",

    options:["12 in. (305 mm)","24 in. (610 mm)","36 in. (915 mm)","48 in. (1.22 m)"],

    answer:2, ref:"NFPA 72 §29.8.3.9",

    explanation:"NFPA 72 §29.8.3.9: On peaked or cathedral ceilings the first detector must be within 36 in. (915 mm) horizontally of the peak. Subsequent detectors follow normal spacing below."

  },

  { id:"q6", level:"L1", domain:"Smoke Detectors", difficulty:"Intermediate",

    q:"Ionization smoke detectors should NOT be installed where:",

    options:["Temperatures remain between 32 and 100 deg F","Relative humidity is consistently high, steam is present, or excessive dust/fumes exist","The ceiling height is less than 10 ft","Fluorescent lighting is present"],

    answer:1, ref:"NFPA 72 §29.8.2.2",

    explanation:"NFPA 72 §29.8.2.2: Ionization detectors are susceptible to false alarms from steam, high humidity, and airborne particulates. These environments require photoelectric or heat detectors."

  },

  { id:"q7", level:"L1", domain:"Smoke Detectors", difficulty:"Intermediate",

    q:"A duct smoke detector sampling tube must extend:",

    options:["At least 6 in. into the duct","One-third of the duct width","One-half of the duct width","Completely across the full width of the duct"],

    answer:3, ref:"NFPA 72 §29.7.5.5",

    explanation:"NFPA 72 §29.7.5.5: The sampling tube must span the full duct width to sample the entire airstream. Partial insertion misses smoke on the far side of the duct."

  },

  { id:"q8", level:"L1", domain:"Smoke Detectors", difficulty:"Basic",

    q:"Duct smoke detectors are intended to:",

    options:["Replace open-area smoke detectors on each floor","Detect smoke in the HVAC airstream and shut down air handlers","Provide primary means of alarm for occupied spaces","Monitor supervisory conditions only"],

    answer:1, ref:"NFPA 72 §29.7.2",

    explanation:"NFPA 72 §29.7.2: Duct detectors detect smoke in the air handler to prevent smoke distribution. They are NOT a substitute for open-area protection."

  },

  { id:"q9", level:"L2", domain:"Smoke Detectors", difficulty:"Advanced",

    q:"For elevator lobby smoke detectors used for Phase 1 recall, the detector must be within how many feet horizontally of the elevator door centerline?",

    options:["5 ft (1.5 m)","10 ft (3.0 m)","21 ft (6.4 m)","30 ft (9.1 m)"],

    answer:2, ref:"NFPA 72 §29.10.2.1",

    explanation:"NFPA 72 §29.10.2.1: Elevator lobby detectors must be within 21 ft (6.4 m) horizontally of the elevator door centerline and within 60 in. (1.5 m) vertically from the top of the door."

  },

  { id:"q10", level:"L2", domain:"Smoke Detectors", difficulty:"Advanced",

    q:"A smoke detector in an elevator machine room that activates causes:",

    options:["Only that machine room alarm to sound","Phase 1 recall of ALL cars served by that machine room","Phase 2 recall of the nearest car only","Supervisory signal only"],

    answer:1, ref:"NFPA 72 §29.10.3",

    explanation:"NFPA 72 §29.10.3: Any smoke detector in the elevator machine room initiates Phase 1 recall of ALL elevator cars served by that machine room."

  },

  { id:"q11", level:"L1", domain:"Smoke Detectors", difficulty:"Basic",

    q:"The normal operating temperature range for a standard listed smoke detector is:",

    options:["0 to 120 deg F (-18 to 49 deg C)","32 to 100 deg F (0 to 38 deg C)","40 to 110 deg F (4 to 43 deg C)","50 to 95 deg F (10 to 35 deg C)"],

    answer:1, ref:"NFPA 72 §29.8.2 / UL 268",

    explanation:"Standard smoke detectors are listed for 32 to 100 deg F (0 to 38 deg C). Locations outside this range require detectors specifically listed for that temperature environment."

  },

  { id:"q12", level:"L1", domain:"Smoke Detectors", difficulty:"Intermediate",

    q:"Photoelectric smoke detectors are generally best at detecting:",

    options:["Fast-flaming fires with minimal visible smoke","Slow smoldering fires producing large visible particles","Gas fires","Heat from cooking equipment"],

    answer:1, ref:"NFPA 72 / UL 268",

    explanation:"Photoelectric detectors use light scattering and respond best to large visible smoke particles typical of smoldering fires. Ionization detectors respond better to fast-flaming fires."

  },

  { id:"q13", level:"L1", domain:"Smoke Detectors", difficulty:"Intermediate",

    q:"In which location should a duct smoke detector be installed on the supply side of an AHU?",

    options:["Before the air filter","Downstream of the filters and air handling equipment","At the outdoor air intake","In the return air plenum only"],

    answer:1, ref:"NFPA 72 §29.7.5.2",

    explanation:"NFPA 72 §29.7.5.2: Supply duct detectors must be installed downstream of the AHU and filters — to detect smoke being distributed into occupied spaces, not at the outdoor air intake."

  },

  // ── HEAT DETECTORS ──────────────────────────────────────────────────────────

  { id:"q14", level:"L1", domain:"Heat Detectors", difficulty:"Basic",

    q:"A rate-of-rise heat detector activates when temperature rises faster than:",

    options:["5 deg F (2.8 deg C) per minute","10 deg F (5.6 deg C) per minute","15 deg F (8.3 deg C) per minute","20 deg F (11.1 deg C) per minute"],

    answer:2, ref:"NFPA 72 §29.6.3",

    explanation:"Rate-of-rise detectors respond when temperature rises more than 15 deg F (8.3 deg C) per minute. They should NOT be used where normal conditions cause this rate of change."

  },

  { id:"q15", level:"L1", domain:"Heat Detectors", difficulty:"Basic",

    q:"Which heat detector type is required where ambient consistently exceeds 100 deg F (38 deg C)?",

    options:["Rate-of-rise only","Combination heat detector","Fixed-temperature heat detector","Ionization smoke detector"],

    answer:2, ref:"NFPA 72 §29.6.2",

    explanation:"Fixed-temperature heat detectors are required in high-ambient environments above 100 deg F. ROR detectors may false alarm from normal temperature changes in such areas."

  },

  { id:"q16", level:"L1", domain:"Heat Detectors", difficulty:"Intermediate",

    q:"A loading dock has rapid temperature changes when dock doors open. Which detector should NOT be used there?",

    options:["Fixed-temperature 135 deg F","Fixed-temperature 190 deg F","Rate-of-rise detector","Combination heat detector"],

    answer:2, ref:"NFPA 72 §29.6.3",

    explanation:"Rate-of-rise detectors are unsuitable where temperature normally rises faster than 15 deg F/min. Loading docks have this condition. Fixed-temperature is the correct choice."

  },

  { id:"q17", level:"L1", domain:"Heat Detectors", difficulty:"Intermediate",

    q:"When joists or beams exceed what depth may detectors need to be placed in each beam pocket?",

    options:["2 in. (51 mm)","4 in. (100 mm)","8 in. (203 mm)","12 in. (305 mm)"],

    answer:2, ref:"NFPA 72 §29.6.4.2",

    explanation:"NFPA 72 §29.6.4.2: Beams or joists deeper than 8 in. (203 mm) that are spaced more than 3 ft (0.9 m) apart may obstruct heat flow, requiring detectors in each beam pocket."

  },

  { id:"q18", level:"L1", domain:"Heat Detectors", difficulty:"Intermediate",

    q:"A combination heat detector responds to:",

    options:["Smoke and heat simultaneously","Either fixed-temperature OR rate-of-rise, whichever occurs first","Only fixed-temperature conditions","Only rate-of-rise conditions"],

    answer:1, ref:"NFPA 72 §29.6.5",

    explanation:"A combination heat detector contains both fixed-temperature and rate-of-rise elements. It activates when either threshold is reached first — providing dual detection capability."

  },

  // ── MANUAL PULL STATIONS ──────────────────────────────────────────────────

  { id:"q19", level:"L1", domain:"Manual Pull Stations", difficulty:"Basic",

    q:"Manual fire alarm boxes must be located within how many feet of each exit door opening?",

    options:["3 ft (0.9 m)","5 ft (1.5 m)","8 ft (2.4 m)","10 ft (3.0 m)"],

    answer:1, ref:"NFPA 72 §17.14.3.1",

    explanation:"NFPA 72 §17.14.3.1: Manual boxes must be within 5 ft (1.5 m) of the exit door opening, on the latch side, on each floor at each exit."

  },

  { id:"q20", level:"L1", domain:"Manual Pull Stations", difficulty:"Basic",

    q:"The operable part of a manual fire alarm box must be mounted between:",

    options:["36 and 48 in. AFF","42 and 54 in. AFF","48 and 60 in. AFF","54 and 66 in. AFF"],

    answer:1, ref:"NFPA 72 §17.14.8",

    explanation:"NFPA 72 §17.14.8: Not less than 42 in. (1.07 m) and not more than 54 in. (1.37 m) above finished floor, measured to the operable part."

  },

  { id:"q21", level:"L1", domain:"Manual Pull Stations", difficulty:"Basic",

    q:"Manual fire alarm boxes shall be:",

    options:["Locked at all times to prevent tampering","Accessible, unobstructed, and visible","Installed only at stairwells","Painted red to match fire extinguishers"],

    answer:1, ref:"NFPA 72 §17.14.6",

    explanation:"NFPA 72 §17.14.6: All manual fire alarm boxes must be accessible, unobstructed, and visible at all times. They cannot be blocked or locked except where specifically authorized."

  },

  { id:"q22", level:"L1", domain:"Manual Pull Stations", difficulty:"Intermediate",

    q:"How often must manual fire alarm boxes be functionally tested?",

    options:["Monthly","Quarterly","Semiannually","Annually"],

    answer:3, ref:"NFPA 72 Table 14.4.2.2",

    explanation:"NFPA 72 Table 14.4.2.2: Manual fire alarm boxes require annual functional testing. Monthly visual inspection verifies they are unobstructed, visible, and undamaged."

  },

  // ── NOTIFICATION APPLIANCES: AUDIBLE ─────────────────────────────────────

  { id:"q23", level:"L1", domain:"Notification Appliances", difficulty:"Basic",

    q:"The minimum sound pressure level for audible notification appliances above average ambient is:",

    options:["5 dB above average ambient","10 dB above average ambient","15 dB above average ambient","20 dB above average ambient"],

    answer:2, ref:"NFPA 72 §18.4.3",

    explanation:"NFPA 72 §18.4.3: At least 15 dB above the average ambient sound level OR 5 dB above the maximum 60-second sound level — whichever is greater."

  },

  { id:"q24", level:"L1", domain:"Notification Appliances", difficulty:"Basic",

    q:"What is the minimum dBA required at pillow level in sleeping areas?",

    options:["65 dBA","70 dBA","75 dBA","85 dBA"],

    answer:2, ref:"NFPA 72 §18.4.3.2",

    explanation:"NFPA 72 §18.4.3.2: A minimum of 75 dBA at the pillow is required in sleeping areas. This typically requires audible appliances inside the sleeping room."

  },

  { id:"q25", level:"L1", domain:"Notification Appliances", difficulty:"Basic",

    q:"The maximum dBA allowed at the minimum hearing distance from an audible appliance is:",

    options:["100 dBA","105 dBA","110 dBA","120 dBA"],

    answer:2, ref:"NFPA 72 §18.4.3.1",

    explanation:"NFPA 72 §18.4.3.1: Maximum is 110 dBA at the minimum hearing distance. This upper limit protects occupant hearing from dangerously loud alarms."

  },

  { id:"q26", level:"L1", domain:"Notification Appliances", difficulty:"Basic",

    q:"The standard emergency evacuation signal uses which temporal pattern?",

    options:["Temporal Code 2-2-2","Temporal Code 3-3-3","Temporal Code 4-4-4","Continuous tone"],

    answer:1, ref:"NFPA 72 §18.4.2.1 / ANSI S3.41",

    explanation:"Temporal 3-3-3: three 0.5-sec ON pulses with 0.5-sec OFF between, then 1.5 sec OFF, repeating. This is the mandatory evacuation signal per NFPA 72 §18.4.2.1."

  },

  { id:"q27", level:"L1", domain:"Notification Appliances", difficulty:"Intermediate",

    q:"Low-frequency 520 Hz audible appliances are required in:",

    options:["All public corridors","All assembly occupancies","Sleeping areas","Areas with high ambient noise only"],

    answer:2, ref:"NFPA 72 §18.4.5.1",

    explanation:"NFPA 72 §18.4.5.1: A 520 Hz (+/-10%) square-wave signal is required in sleeping areas. Research shows this frequency wakes sleeping occupants more effectively than higher frequencies."

  },

  { id:"q28", level:"L1", domain:"Notification Appliances", difficulty:"Intermediate",

    q:"Audible appliances mounted on walls should have their center at or above:",

    options:["72 in. (1.83 m) AFF","84 in. (2.13 m) AFF","90 in. (2.29 m) AFF","96 in. (2.44 m) AFF"],

    answer:2, ref:"NFPA 72 §18.4.4.1",

    explanation:"NFPA 72 §18.4.4.1: Wall-mounted audible appliances shall have their center at or above 90 in. (2.29 m) AFF, or within 6 in. (150 mm) of the ceiling if lower."

  },

  // ── NOTIFICATION APPLIANCES: VISIBLE ────────────────────────────────────

  { id:"q29", level:"L1", domain:"Notification Appliances", difficulty:"Basic",

    q:"What is the required strobe flash rate per NFPA 72?",

    options:["0.5 to 1 flash per second","1 to 2 flashes per second","2 to 3 flashes per second","3 to 4 flashes per second"],

    answer:1, ref:"NFPA 72 §18.5.4.2",

    explanation:"NFPA 72 §18.5.4.2: Strobe flash rates must be between 1 and 2 Hz. Faster rates increase seizure risk; slower rates reduce effectiveness."

  },

  { id:"q30", level:"L1", domain:"Notification Appliances", difficulty:"Basic",

    q:"What is the minimum strobe intensity required in sleeping areas?",

    options:["15 cd","75 cd","95 cd","110 cd"],

    answer:3, ref:"NFPA 72 §18.5.4.4",

    explanation:"NFPA 72 §18.5.4.4: Minimum 110 cd in sleeping areas. The strobe must also be within 16 ft (4.9 m) of the pillow."

  },

  { id:"q31", level:"L1", domain:"Notification Appliances", difficulty:"Basic",

    q:"Strobes in the same room or field of view must be:",

    options:["The same candela rating","Ceiling-mounted only","Synchronized","On Class A circuits"],

    answer:2, ref:"NFPA 72 §18.5.4.6",

    explanation:"NFPA 72 §18.5.4.6: Synchronization of all strobes in the same room or same field of view is required to prevent photosensitive seizures."

  },

  { id:"q32", level:"L1", domain:"Notification Appliances", difficulty:"Intermediate",

    q:"Wall-mounted strobes must have their lens mounted between:",

    options:["60 and 72 in. AFF","72 and 84 in. AFF","80 and 96 in. AFF","84 and 96 in. AFF"],

    answer:2, ref:"NFPA 72 §18.5.4.1",

    explanation:"NFPA 72 §18.5.4.1: The strobe lens center must be between 80 in. (2.03 m) and 96 in. (2.44 m) AFF, or within 6 in. (152 mm) of the ceiling if ceiling is lower than 80 in."

  },

  { id:"q33", level:"L1", domain:"Notification Appliances", difficulty:"Intermediate",

    q:"In a corridor not exceeding 20 ft (6.1 m) wide, strobes must be spaced no more than:",

    options:["50 ft (15.2 m) apart","100 ft (30.5 m) apart","150 ft (45.7 m) apart","200 ft (61.0 m) apart"],

    answer:1, ref:"NFPA 72 §18.5.5.6",

    explanation:"NFPA 72 §18.5.5.6: Corridors 20 ft or less wide need one strobe every 100 ft (30.5 m), centered so visible from any point in the corridor."

  },

  { id:"q34", level:"L1", domain:"Notification Appliances", difficulty:"Intermediate",

    q:"A room 40 ft x 40 ft requires a minimum strobe intensity of:",

    options:["30 cd","34 cd","60 cd","95 cd"],

    answer:2, ref:"NFPA 72 Table 18.5.4.3.1(a)",

    explanation:"Per NFPA 72 Table 18.5.4.3.1(a), a single wall-mounted strobe covering up to a 40x40 ft room requires minimum 60 cd. A 30 cd unit only covers 28x28 ft."

  },

  { id:"q35", level:"L1", domain:"Notification Appliances", difficulty:"Intermediate",

    q:"If a ceiling is only 78 in. (1.98 m) high, where must a wall-mounted strobe be located?",

    options:["At 72 in. (1.83 m) AFF","Within 6 in. (152 mm) of the ceiling","Cannot be installed on that wall","At 60 in. (1.52 m) AFF"],

    answer:1, ref:"NFPA 72 §18.5.4.1",

    explanation:"NFPA 72 §18.5.4.1: When the ceiling is below 80 in., the strobe must be within 6 in. (152 mm) of the ceiling. This exception handles low-ceiling environments."

  },

  // ── POWER SUPPLIES ──────────────────────────────────────────────────────────

  { id:"q36", level:"L1", domain:"Power Supplies", difficulty:"Basic",

    q:"Secondary power must keep a fire alarm system in standby for how long before providing alarm power?",

    options:["4 hours, then 5 min alarm","8 hours, then 5 min alarm","24 hours, then 5 min alarm","24 hours, then 15 min alarm (standard buildings)"],

    answer:2, ref:"NFPA 72 §10.5.7.2",

    explanation:"NFPA 72 §10.5.7.2: Secondary power must support 24 hours in normal (standby) mode, then 5 minutes of full alarm notification appliance load."

  },

  { id:"q37", level:"L1", domain:"Power Supplies", difficulty:"Basic",

    q:"The primary power supply branch circuit at the panel must be labeled:",

    options:["EMERGENCY","FIRE ALARM","LIFE SAFETY","DO NOT DISCONNECT"],

    answer:1, ref:"NFPA 72 §10.5.3",

    explanation:"NFPA 72 §10.5.3: The dedicated branch circuit for the fire alarm system must be permanently labeled FIRE ALARM at the electrical panel."

  },

  { id:"q38", level:"L1", domain:"Power Supplies", difficulty:"Intermediate",

    q:"How often must fire alarm batteries receive a load (discharge) test?",

    options:["Monthly","Quarterly","Semiannually","Annually"],

    answer:3, ref:"NFPA 72 Table 14.4.2.2",

    explanation:"NFPA 72 Table 14.4.2.2: Battery load test is annually. Voltage and charger current tests are quarterly. Visual inspection is monthly."

  },

  { id:"q39", level:"L2", domain:"Power Supplies", difficulty:"Advanced",

    q:"High-rise buildings require secondary power for 24 hours standby plus how many minutes of full alarm?",

    options:["5 minutes","10 minutes","15 minutes","30 minutes"],

    answer:2, ref:"NFPA 72 §10.5.7.3",

    explanation:"NFPA 72 §10.5.7.3: High-rise buildings require 24 hours standby plus 15 minutes of full alarm notification appliance load — compared to 5 minutes for standard buildings."

  },

  { id:"q40", level:"L2", domain:"Power Supplies", difficulty:"Advanced",

    q:"A system has 0.8 A standby and 6.0 A alarm current. Including the 1.2 safety factor, the minimum battery AH is:",

    options:["20.6 AH","23.8 AH","24.5 AH","27.0 AH"],

    answer:1, ref:"NFPA 72 §10.5.7.2",

    explanation:"[(0.8 x 24) + (6.0 x 5/60)] x 1.2 = [19.2 + 0.5] x 1.2 = 19.7 x 1.2 = 23.64 AH. Select next available size: 23.8 AH minimum."

  },

  { id:"q41", level:"L2", domain:"Power Supplies", difficulty:"Advanced",

    q:"A 300 ft (one-way) NAC uses 14 AWG (2.525 ohm/1000 ft) with 2.0 A load. Voltage drop is:",

    options:["1.52 V","3.03 V","4.55 V","6.06 V"],

    answer:1, ref:"Vdrop = 2 x L x (R/1000) x I",

    explanation:"Vdrop = 2 x 300 x (2.525/1000) x 2.0 = 600 x 0.002525 x 2.0 = 600 x 0.00505 = 3.03 V. Always multiply one-way length by 2 for round-trip conductor resistance."

  },

  // ── CIRCUITS & PATHWAYS ─────────────────────────────────────────────────────

  { id:"q42", level:"L1", domain:"Circuits and Pathways", difficulty:"Basic",

    q:"Class A differs from Class B because Class A:",

    options:["Uses smaller wire","Requires no EOL device","Continues operating through a single open fault via a return path","Has no ground fault detection"],

    answer:2, ref:"NFPA 72 §12.3.1",

    explanation:"NFPA 72 §12.3.1: Class A uses a return path so a single open fault does not prevent signal transmission. Class B has no return path; an open disables devices beyond the break."

  },

  { id:"q43", level:"L1", domain:"Circuits and Pathways", difficulty:"Basic",

    q:"The purpose of an end-of-line (EOL) resistor on a Class B circuit is:",

    options:["Limits current to the last device","Allows circuit integrity monitoring — open or short causes a trouble signal","Terminates the circuit to prevent radio interference","Provides backup power to the last device"],

    answer:1, ref:"NFPA 72 §12.3.2",

    explanation:"The EOL resistor creates a known resistance at the circuit end. An open fault increases resistance to infinity; a short decreases it to near zero. Either change triggers a trouble signal at the FACU."

  },

  { id:"q44", level:"L1", domain:"Circuits and Pathways", difficulty:"Intermediate",

    q:"What does a ground fault on a Class B NAC typically cause?",

    options:["All devices on the circuit activate","Circuit operates normally with no indication","A trouble signal at the FACU","The panel goes into full alarm"],

    answer:2, ref:"NFPA 72 §12.3.2",

    explanation:"A ground fault on a Class B circuit generates a trouble signal at the FACU. The circuit may continue to operate depending on fault location, but the trouble alerts personnel to investigate."

  },

  { id:"q45", level:"L2", domain:"Circuits and Pathways", difficulty:"Intermediate",

    q:"Pathway survivability Level 2 requires:",

    options:["No special protection","Metal conduit or equivalent","2-hour fire-rated CI cable or 2-hour rated enclosure","2-hour rated cable plus a redundant pathway"],

    answer:2, ref:"NFPA 72 §12.4.3",

    explanation:"NFPA 72 §12.4.3: Level 2 = 2-hour fire-rated circuit integrity (CI) cable or routing through a 2-hour fire-rated enclosure. Level 1 = metal conduit. Level 3 = Level 2 plus redundancy."

  },

  { id:"q46", level:"L2", domain:"Circuits and Pathways", difficulty:"Advanced",

    q:"Which pathway class uses a performance-based engineering analysis approach?",

    options:["Class A","Class B","Class C","Class N"],

    answer:2, ref:"NFPA 72 §12.3.5",

    explanation:"NFPA 72 §12.3.5: Class C pathways use a performance-based approach where the designer demonstrates required reliability through engineering analysis rather than prescriptive wiring."

  },

  { id:"q47", level:"L1", domain:"Circuits and Pathways", difficulty:"Basic",

    q:"Which NFPA 70 article governs fire alarm wiring installations?",

    options:["Article 300","Article 725","Article 760","Article 800"],

    answer:2, ref:"NFPA 70 Article 760",

    explanation:"NFPA 70 Article 760 covers fire protective signaling systems, including PLFA and NPLFA circuit installation requirements, cable types, and restrictions."

  },

  { id:"q48", level:"L1", domain:"Circuits and Pathways", difficulty:"Intermediate",

    q:"Power-limited fire alarm (PLFA) circuits are allowed relaxed installation methods because:",

    options:["They carry more current","They have inherent power output limits that reduce fire and shock hazards","They require metal conduit throughout","They cannot be used with addressable systems"],

    answer:1, ref:"NFPA 70 Article 760 Part III",

    explanation:"NFPA 70 Article 760: PLFA circuits have power output limitations that reduce hazards, allowing listed FPLR or FPLP cable without conduit in many applications — unlike NPLFA circuits."

  },

  { id:"q49", level:"L2", domain:"Circuits and Pathways", difficulty:"Advanced",

    q:"During ground fault testing on a Class A SLC, what should happen?",

    options:["All devices on the circuit stop operating","System generates an alarm signal","System generates a trouble signal but continues operating via the return path","Control panel shuts down"],

    answer:2, ref:"NFPA 72 §12.3.1",

    explanation:"On a Class A circuit, a single ground fault generates a trouble signal but the system continues to operate because the return path maintains communication around the fault."

  },

  // ── ITM ────────────────────────────────────────────────────────────────────

  { id:"q50", level:"L1", domain:"ITM", difficulty:"Basic",

    q:"How often must the fire alarm control unit (FACU) receive a visual inspection?",

    options:["Weekly","Monthly","Quarterly","Semiannually"],

    answer:1, ref:"NFPA 72 Table 14.3.1",

    explanation:"NFPA 72 Table 14.3.1: Monthly visual inspection of the FACU verifies normal operation, no active trouble indicators, and acceptable physical condition."

  },

  { id:"q51", level:"L1", domain:"ITM", difficulty:"Basic",

    q:"How often must smoke detectors receive a functional test?",

    options:["Monthly","Quarterly","Semiannually","Annually"],

    answer:3, ref:"NFPA 72 Table 14.4.2.2",

    explanation:"NFPA 72 Table 14.4.2.2: Annual functional testing for smoke detectors. Listed automatic self-test detectors may qualify for testing every other year under specific conditions."

  },

  { id:"q52", level:"L1", domain:"ITM", difficulty:"Basic",

    q:"Waterflow alarm-initiating devices must be functionally tested at what interval?",

    options:["Monthly","Quarterly","Semiannually","Annually"],

    answer:1, ref:"NFPA 72 Table 14.4.2.2",

    explanation:"NFPA 72 Table 14.4.2.2: Waterflow alarm devices require quarterly functional testing — more frequent than most other devices due to their critical role."

  },

  { id:"q53", level:"L1", domain:"ITM", difficulty:"Basic",

    q:"Valve supervisory switches must be functionally tested at what interval?",

    options:["Monthly","Quarterly","Semiannually","Annually"],

    answer:3, ref:"NFPA 72 Table 14.4.2.2",

    explanation:"NFPA 72 Table 14.4.2.2: Valve supervisory switches require annual functional testing. Monthly visual inspection confirms the valve is in the fully open position."

  },

  { id:"q54", level:"L1", domain:"ITM", difficulty:"Intermediate",

    q:"Before taking a fire alarm system offline for service, the technician MUST first:",

    options:["Disable the panel audible signal","Notify the supervising station, building owner, and AHJ","Replace all batteries","Test all smoke detectors first"],

    answer:1, ref:"NFPA 72 §10.7",

    explanation:"NFPA 72 §10.7: Before any planned system impairment, notify the supervising station (prevents false dispatch), building owner, and AHJ. A fire watch may also be required."

  },

  { id:"q55", level:"L1", domain:"ITM", difficulty:"Basic",

    q:"What color indicator on the FACU identifies a trouble condition?",

    options:["Red","Green","Yellow (amber)","Blue"],

    answer:2, ref:"NFPA 72 §10.6.6",

    explanation:"NFPA 72 §10.6.6: Trouble signals use a yellow (amber) indicator. Alarm = red. Normal/AC power = green."

  },

  { id:"q56", level:"L1", domain:"ITM", difficulty:"Intermediate",

    q:"A smoke detector sensitivity test is typically performed using:",

    options:["Compressed air blown at the detector","A listed aerosol (canned smoke) or calibrated smoke generator","A heat gun aimed at the sensor","An open window to create air movement"],

    answer:1, ref:"NFPA 72 §14.4.9.4",

    explanation:"NFPA 72 §14.4.9.4: Sensitivity testing requires a listed aerosol or calibrated smoke generator to verify the detector responds within its listed sensitivity range."

  },

  { id:"q57", level:"L2", domain:"ITM", difficulty:"Intermediate",

    q:"Fire alarm system records at the protected premises must be retained for:",

    options:["1 year","3 years","5 years","The life of the system"],

    answer:3, ref:"NFPA 72 §14.6.2",

    explanation:"NFPA 72 §14.6.2: Records must be retained for the life of the system at the protected premises. The supervising station retains records for a minimum of 1 year."

  },

  { id:"q58", level:"L1", domain:"ITM", difficulty:"Basic",

    q:"Heat detectors must be functionally tested how often?",

    options:["Monthly","Quarterly","Semiannually","Annually"],

    answer:3, ref:"NFPA 72 Table 14.4.2.2",

    explanation:"NFPA 72 Table 14.4.2.2: Heat detectors require annual functional testing using a listed heat source to bring the element to the activation threshold."

  },

  { id:"q59", level:"L2", domain:"ITM", difficulty:"Advanced",

    q:"During initial acceptance testing, what percentage of devices must be tested?",

    options:["10%","25%","50%","100%"],

    answer:3, ref:"NFPA 72 §14.4.1.2",

    explanation:"NFPA 72 §14.4.1.2: 100% of all initiating devices, notification appliances, and ancillary functions must be tested at initial acceptance. No sampling is permitted."

  },

  { id:"q60", level:"L2", domain:"ITM", difficulty:"Intermediate",

    q:"A trouble signal must be transmitted to the supervising station within:",

    options:["30 seconds","90 seconds","200 seconds","300 seconds"],

    answer:2, ref:"NFPA 72 §26.6.3.2.2",

    explanation:"NFPA 72 §26.6.3.2.2: Trouble signals must transmit to the supervising station within 200 seconds of the fault condition. Alarm signals must transmit within 90 seconds."

  },

  { id:"q61", level:"L1", domain:"ITM", difficulty:"Intermediate",

    q:"A smoke detector sensitivity test shows response at 4.0% obs/ft but listed range is 0.5 to 3.5% obs/ft. The technician should:",

    options:["Document and leave in service","Clean it and retest; if still out of range, replace it","Adjust sensitivity manually","Report to AHJ only"],

    answer:1, ref:"NFPA 72 §14.4.9",

    explanation:"NFPA 72 §14.4.9: If a detector is outside its listed sensitivity range, clean it and retest. If still out of range after cleaning, it must be replaced. Out-of-range detectors cannot remain in service."

  },

  { id:"q62", level:"L1", domain:"ITM", difficulty:"Basic",

    q:"How often must remote annunciators be functionally tested?",

    options:["Monthly","Quarterly","Semiannually","Annually"],

    answer:3, ref:"NFPA 72 Table 14.4.2.2",

    explanation:"NFPA 72 Table 14.4.2.2: Remote annunciators require annual functional testing to verify they correctly display alarm, supervisory, and trouble conditions from the correct zone/device."

  },

  { id:"q63", level:"L1", domain:"ITM", difficulty:"Basic",

    q:"After completing a fire alarm test, what document must be completed and left on the premises?",

    options:["AHJ permit","Record of inspection and testing","Insurance certification","Manufacturer warranty card"],

    answer:1, ref:"NFPA 72 §14.6.1",

    explanation:"NFPA 72 §14.6.1: A record of inspection and test results must be completed and a copy left on the premises, documenting what was tested, results, and deficiencies found."

  },

  // ── SUPERVISING STATIONS ─────────────────────────────────────────────────

  { id:"q64", level:"L1", domain:"Supervising Stations", difficulty:"Basic",

    q:"A central station must retransmit an alarm to the fire department within:",

    options:["30 seconds","60 seconds","90 seconds","200 seconds"],

    answer:2, ref:"NFPA 72 §26.6.3.2.1",

    explanation:"NFPA 72 §26.6.3.2.1: Alarm signals must be retransmitted to the fire department within 90 seconds of receipt at any supervising station type."

  },

  { id:"q65", level:"L1", domain:"Supervising Stations", difficulty:"Basic",

    q:"Which supervising station type is owned and operated by the property owner with 24/7 operators?",

    options:["Central station","Remote supervising station","Proprietary supervising station","Local energy system"],

    answer:2, ref:"NFPA 72 §26.4.3",

    explanation:"NFPA 72 §26.4.3: A proprietary supervising station is established and operated by the property owner(s) with operators on duty at all times."

  },

  { id:"q66", level:"L2", domain:"Supervising Stations", difficulty:"Intermediate",

    q:"A DACT must be connected to:",

    options:["One dedicated telephone line","Two separate telephone lines","A fiber optic network","A dedicated radio frequency"],

    answer:1, ref:"NFPA 72 §26.6.3.2",

    explanation:"NFPA 72 §26.6.3.2: A DACT must be connected to two separate telephone lines for redundancy. Maximum polling interval: 24 hours."

  },

  { id:"q67", level:"L2", domain:"Supervising Stations", difficulty:"Intermediate",

    q:"Central station runner service must arrive at the protected premises within:",

    options:["1 hour","2 hours","4 hours","8 hours"],

    answer:1, ref:"NFPA 72 §26.4.2.1",

    explanation:"NFPA 72 §26.4.2.1: Central station service requires runner service within 2 hours of an alarm signal to investigate the condition at the protected premises."

  },

  // ── ACCEPTANCE TESTING ──────────────────────────────────────────────────────

  { id:"q68", level:"L2", domain:"Acceptance Testing", difficulty:"Intermediate",

    q:"Opening the inspector's test connection should produce a waterflow alarm at the FACU within:",

    options:["30 seconds","60 seconds","90 seconds","120 seconds"],

    answer:2, ref:"NFPA 72 §17.12.3",

    explanation:"NFPA 72 §17.12.3: The retard period must not exceed 90 seconds. The ITC simulates a single sprinkler flow and must produce an alarm within 90 seconds."

  },

  { id:"q69", level:"L2", domain:"Acceptance Testing", difficulty:"Advanced",

    q:"For a voice evacuation system, the minimum acceptable STI score is:",

    options:["0.25","0.35","0.45","0.55"],

    answer:2, ref:"NFPA 72 §24.4.2.1",

    explanation:"NFPA 72 §24.4.2.1: STI measured by STIPA method must be at least 0.45 (acceptable intelligibility). Measured at a minimum of one location per 1,000 sq ft."

  },

  { id:"q70", level:"L2", domain:"Acceptance Testing", difficulty:"Intermediate",

    q:"The maximum time from device activation to alarm signal at the FACU is:",

    options:["5 seconds","10 seconds","20 seconds","30 seconds"],

    answer:1, ref:"NFPA 72 §23.8.5",

    explanation:"NFPA 72 §23.8.5: Fire alarm systems must produce an alarm at the FACU within 10 seconds of actuation of any initiating device."

  },

  { id:"q71", level:"L2", domain:"Acceptance Testing", difficulty:"Intermediate",

    q:"Primary to secondary power transfer must occur within:",

    options:["10 seconds","30 seconds","60 seconds","90 seconds"],

    answer:1, ref:"NFPA 72 §10.5.7",

    explanation:"NFPA 72 §10.5.7: On loss of primary power the system must automatically transfer to secondary power within 30 seconds without interruption of service."

  },

  { id:"q72", level:"L2", domain:"Acceptance Testing", difficulty:"Advanced",

    q:"Sound pressure level measurements during acceptance testing must be taken with:",

    options:["A standard smartphone app","A calibrated sound level meter meeting ANSI standards","A visual estimate based on experience","The manufacturer's published rating only"],

    answer:1, ref:"NFPA 72 §14.4.10",

    explanation:"NFPA 72 §14.4.10: A calibrated sound level meter meeting applicable ANSI standards must be used. App-based meters are not acceptable for code compliance testing."

  },

  { id:"q73", level:"L2", domain:"Acceptance Testing", difficulty:"Intermediate",

    q:"When acceptance testing finds a strobe is not synchronized with others in the room, the technician should:",

    options:["Document it and approve the system","Correct the synchronization before system acceptance","Replace all strobes with higher-rated units","Notify building owner but allow occupancy"],

    answer:1, ref:"NFPA 72 §18.5.4.6",

    explanation:"NFPA 72 §18.5.4.6 requires strobe synchronization. Unsynchronized strobes found during acceptance testing are a deficiency that must be corrected before the system is accepted."

  },

  // ── SYSTEM LAYOUT & SHOP DRAWINGS ───────────────────────────────────────────

  { id:"q74", level:"L2", domain:"System Layout", difficulty:"Intermediate",

    q:"The standard battery formula for a standard (non-high-rise) building is:",

    options:["(Standby A x 8 hrs) + (Alarm A x 5/60 hrs) x 1.2","(Standby A x 24 hrs) + (Alarm A x 5/60 hrs) x 1.2","(Standby A x 24 hrs) + (Alarm A x 15/60 hrs) x 1.2","(Standby A x 48 hrs) + (Alarm A x 5/60 hrs) x 1.0"],

    answer:1, ref:"NFPA 72 §10.5.7.2",

    explanation:"Standard battery formula: [(Standby A x 24 hrs) + (Alarm A x 5/60 hrs)] x 1.2 safety factor = minimum AH needed. High-rise uses 15/60 hrs for alarm time."

  },

  { id:"q75", level:"L2", domain:"System Layout", difficulty:"Intermediate",

    q:"Voltage drop calculations for a two-conductor circuit use the formula:",

    options:["Vdrop = Length x R x I","Vdrop = 2 x Length x (R/1000) x I","Vdrop = Length x (R/1000) x I squared","Vdrop = (R/1000) x I"],

    answer:1, ref:"Ohm's Law / NFPA 70",

    explanation:"Vdrop = 2 x L(ft) x (R/1000 ft) x I(A). Multiply by 2 because current travels out AND back through the conductor pair."

  },

  { id:"q76", level:"L2", domain:"System Layout", difficulty:"Intermediate",

    q:"A sequence of operations matrix documents:",

    options:["Wiring routes between devices","What each input causes each output to do","Battery backup calculations","Conductor size selections"],

    answer:1, ref:"NFPA 72 §7.8.2.2",

    explanation:"A sequence of operations (SOP) matrix shows what each output (notification, HVAC shutdown, door release, elevator recall) does when each input (alarm, supervisory, trouble) activates."

  },

  { id:"q77", level:"L2", domain:"System Layout", difficulty:"Basic",

    q:"As-built drawings must be provided to the system owner:",

    options:["Before installation begins","At the midpoint of installation","At project close-out upon acceptance","Only if requested by the AHJ"],

    answer:2, ref:"NFPA 72 §7.8.2",

    explanation:"NFPA 72 §7.8.2: As-built drawings reflecting the actual completed installation must be provided to the owner at project close-out."

  },

  { id:"q78", level:"L2", domain:"System Layout", difficulty:"Intermediate",

    q:"Minimum working space clearance in front of a fire alarm control panel per NFPA 70 is:",

    options:["24 in. (610 mm)","30 in. (762 mm)","36 in. (914 mm)","48 in. (1.22 m)"],

    answer:2, ref:"NFPA 70 §110.26(A)",

    explanation:"NFPA 70 §110.26(A): Minimum 36 in. (914 mm) of clear working space depth in front of electrical panels including FACUs. Width: 30 in. or equipment width, whichever is greater."

  },

  { id:"q79", level:"L2", domain:"System Layout", difficulty:"Advanced",

    q:"18 AWG wire (6.385 ohm/1000 ft) runs 400 ft one-way with 1.2 A load. Voltage drop is:",

    options:["3.07 V","6.13 V","9.21 V","12.28 V"],

    answer:1, ref:"Vdrop = 2 x L x (R/1000) x I",

    explanation:"Vdrop = 2 x 400 x (6.385/1000) x 1.2 = 800 x 0.006385 x 1.2 = 5.108 x 1.2 = 6.13 V."

  },

  { id:"q80", level:"L2", domain:"System Layout", difficulty:"Advanced",

    q:"16 AWG wire (4.016 ohm/1000 ft) runs 300 ft one-way with 1.5 A. Voltage drop is:",

    options:["1.81 V","3.61 V","5.42 V","7.23 V"],

    answer:1, ref:"Vdrop = 2 x L x (R/1000) x I",

    explanation:"Vdrop = 2 x 300 x (4.016/1000) x 1.5 = 600 x 0.004016 x 1.5 = 2.410 x 1.5 = 3.61 V."

  },

  // ── ELECTRICITY ──────────────────────────────────────────────────────────────

  { id:"q81", level:"both", domain:"Electricity", difficulty:"Basic",

    q:"A circuit has 12 ohms resistance and 2 amps current. What is the voltage?",

    options:["6 V","14 V","24 V","48 V"],

    answer:2, ref:"Ohm's Law: V = I x R",

    explanation:"V = I x R = 2 A x 12 ohms = 24 V. Know all three forms: V=IR, I=V/R, R=V/I."

  },

  { id:"q82", level:"both", domain:"Electricity", difficulty:"Basic",

    q:"A 24 V circuit drives 3 A through a resistor. What is the resistance?",

    options:["6 ohms","8 ohms","72 ohms","0.125 ohms"],

    answer:1, ref:"Ohm's Law: R = V / I",

    explanation:"R = V / I = 24 V / 3 A = 8 ohms."

  },

  { id:"q83", level:"both", domain:"Electricity", difficulty:"Intermediate",

    q:"Three series resistors of 4, 6, and 10 ohms connected to 24 V. Total current is:",

    options:["0.6 A","1.2 A","2.0 A","4.0 A"],

    answer:1, ref:"Series circuits / Ohm's Law",

    explanation:"Total series resistance = 4+6+10 = 20 ohms. I = V/R = 24/20 = 1.2 A. Same current flows through all components in series."

  },

  { id:"q84", level:"both", domain:"Electricity", difficulty:"Basic",

    q:"18 AWG wire has resistance of 6.385 ohm/1000 ft. Resistance of a 500 ft one-way run is:",

    options:["1.60 ohms","3.19 ohms","6.39 ohms","12.77 ohms"],

    answer:1, ref:"Wire resistance tables / NFPA 70",

    explanation:"R = 500/1000 x 6.385 = 3.19 ohms one-way. Full round-trip: 2 x 3.19 = 6.39 ohms."

  },

  { id:"q85", level:"both", domain:"Electricity", difficulty:"Intermediate",

    q:"Which wire gauge has LOWER resistance per 1000 ft?",

    options:["22 AWG","18 AWG","14 AWG","12 AWG"],

    answer:3, ref:"NFPA 70 / Conductor sizing",

    explanation:"12 AWG is the largest wire listed (approx 1.588 ohm/1000 ft = lowest resistance). Smaller AWG number = larger wire = lower resistance. 22 AWG is approx 16 ohm/1000 ft."

  },

  { id:"q86", level:"both", domain:"Electricity", difficulty:"Intermediate",

    q:"Power consumed by a circuit with 30 V and 1.5 A is:",

    options:["20 W","30 W","45 W","60 W"],

    answer:2, ref:"P = V x I",

    explanation:"P = V x I = 30 V x 1.5 A = 45 W."

  },

  // ── JOB SAFETY ───────────────────────────────────────────────────────────────

  { id:"q87", level:"L1", domain:"Job Safety", difficulty:"Basic",

    q:"OSHA Lockout/Tagout (LOTO) procedures are covered under:",

    options:["OSHA 29 CFR 1910.147","OSHA 29 CFR 1926.404","NFPA 70E Article 130","NFPA 72 §4.3"],

    answer:0, ref:"OSHA 29 CFR 1910.147",

    explanation:"OSHA 29 CFR 1910.147 (Control of Hazardous Energy) requires de-energizing, locking, tagging, and verifying circuits before working on them."

  },

  { id:"q88", level:"L1", domain:"Job Safety", difficulty:"Basic",

    q:"Fall protection is required in general industry at heights at or above:",

    options:["4 ft (1.2 m)","6 ft (1.8 m)","8 ft (2.4 m)","10 ft (3.0 m)"],

    answer:0, ref:"OSHA 29 CFR 1910.28",

    explanation:"OSHA 29 CFR 1910.28: General industry fall protection required at 4 ft (1.2 m). Construction (CFR 1926) requires it at 6 ft (1.8 m)."

  },

  { id:"q89", level:"L1", domain:"Job Safety", difficulty:"Intermediate",

    q:"A permit-required confined space is one that:",

    options:["Has limited lighting","Is larger than 100 cubic feet","Has limited access, is not for continuous occupancy, and has a known or potential serious hazard","Requires a ladder to enter"],

    answer:2, ref:"OSHA 29 CFR 1910.146",

    explanation:"OSHA 29 CFR 1910.146: A permit-required confined space has limited access/egress, is not designed for continuous employee occupancy, and contains or has potential for a serious safety or health hazard."

  },

  { id:"q90", level:"L1", domain:"Job Safety", difficulty:"Basic",

    q:"An impairment tag on a fire alarm system means:",

    options:["System tested and passed","System or part of system is out of service","System is operating normally","AHJ has approved the system"],

    answer:1, ref:"NFPA 72 §10.7.4",

    explanation:"NFPA 72 §10.7.4: An impairment tag identifies that the system or a portion is out of service, including who impaired it, when, and the reason."

  },

  // ── DEFINITIONS ──────────────────────────────────────────────────────────────

  { id:"q91", level:"L1", domain:"Definitions", difficulty:"Basic",

    q:"The Authority Having Jurisdiction (AHJ) is:",

    options:["The insurance company covering the building","The organization or individual responsible for enforcing code requirements","The fire alarm manufacturer","The building owner"],

    answer:1, ref:"NFPA 72 §3.2.2",

    explanation:"NFPA 72 §3.2.2: The AHJ is the organization, office, or individual responsible for enforcing requirements of a code/standard or approving equipment, materials, installations, or procedures."

  },

  { id:"q92", level:"L1", domain:"Definitions", difficulty:"Basic",

    q:"Listed equipment means it:",

    options:["Has been approved by the AHJ project by project","Is included in a list published by an organization acceptable to the AHJ that maintains periodic inspection of production","Has been tested only once by a third party","Is manufactured in the United States"],

    answer:1, ref:"NFPA 72 §3.2.5",

    explanation:"NFPA 72 §3.2.5: Listed means the equipment is on a list published by an organization (such as UL) acceptable to the AHJ, which conducts periodic inspection of production."

  },

  { id:"q93", level:"L1", domain:"Definitions", difficulty:"Basic",

    q:"An initiating device is:",

    options:["A notification appliance producing an audible signal","A system component that originates transmission of a change-of-state condition","A control unit that receives and processes signals","A power supply for the fire alarm system"],

    answer:1, ref:"NFPA 72 §3.3.130",

    explanation:"NFPA 72 §3.3.130: An initiating device originates a change-of-state signal — examples include smoke detectors, heat detectors, manual pull stations, and waterflow switches."

  },

  { id:"q94", level:"L1", domain:"Definitions", difficulty:"Basic",

    q:"A supervisory signal indicates:",

    options:["An emergency requiring immediate evacuation","A fault in fire alarm wiring","A condition requiring attention related to fire suppression equipment or guard tour","Normal system operation"],

    answer:2, ref:"NFPA 72 §3.3.268",

    explanation:"NFPA 72 §3.3.268: A supervisory signal indicates a condition requiring attention in connection with supervision of guard tours, fire suppression systems, or other life safety equipment."

  },

  { id:"q95", level:"L1", domain:"Definitions", difficulty:"Basic",

    q:"A zone in a fire alarm system is:",

    options:["A circuit supplying power to notification appliances","A defined area within the protected premises to which alarm signals are attributed","A type of wire pathway classification","The area served by a single heat detector"],

    answer:1, ref:"NFPA 72 §3.3.309",

    explanation:"NFPA 72 §3.3.309: A zone is a defined area within the protected premises. When an alarm is received, the zone tells responders which area to investigate."

  },

  { id:"q96", level:"L1", domain:"Definitions", difficulty:"Intermediate",

    q:"Alarm verification is a feature that:",

    options:["Requires two separate detectors to activate before sounding alarm","Delays the alarm signal to confirm actual fire conditions and reduce unwanted alarms","Automatically resets the system after an alarm","Tests detector sensitivity monthly"],

    answer:1, ref:"NFPA 72 §3.3.13",

    explanation:"NFPA 72 §3.3.13: Alarm verification requires smoke detectors to sustain an alarm condition for a minimum period or re-confirm within a set time after reset before the signal is accepted as valid."

  },

  { id:"q97", level:"L1", domain:"Definitions", difficulty:"Basic",

    q:"The term approved as used in NFPA 72 means:",

    options:["Listed by UL","Acceptable to the AHJ","Manufactured in accordance with NFPA standards","Tested by an independent laboratory"],

    answer:1, ref:"NFPA 72 §3.2.1",

    explanation:"NFPA 72 §3.2.1: Approved means acceptable to the AHJ. The AHJ has final authority on what is acceptable. Listed equipment is generally considered approved."

  },

  { id:"q98", level:"L2", domain:"Definitions", difficulty:"Intermediate",

    q:"A Signaling Line Circuit (SLC) is:",

    options:["A circuit supplying power to smoke detectors only","A circuit over which multiple system input/output signals are carried between devices and the control unit","A dedicated circuit for audible notification appliances","A circuit used only for waterflow alarm devices"],

    answer:1, ref:"NFPA 72 §3.3.255",

    explanation:"NFPA 72 §3.3.255: An SLC carries multiple input/output signals between control unit interfaces, transponders, or transmitters — typically used in addressable systems."

  },

  // ── CONTROL UNITS ────────────────────────────────────────────────────────────

  { id:"q99", level:"L1", domain:"Control Units", difficulty:"Basic",

    q:"The FACU must be located:",

    options:["In the basement electrical room","In an area accessible to authorized personnel and protected from physical damage","On the roof for easy access","Adjacent to the main entrance only"],

    answer:1, ref:"NFPA 72 §10.3.1",

    explanation:"NFPA 72 §10.3.1: The FACU must be accessible to authorized personnel and protected from physical damage, tampering, and adverse environmental conditions."

  },

  { id:"q100", level:"L1", domain:"Control Units", difficulty:"Basic",

    q:"A fire alarm system must produce an alarm signal at the FACU within how many seconds of device actuation?",

    options:["5 seconds","10 seconds","20 seconds","30 seconds"],

    answer:1, ref:"NFPA 72 §23.8.5",

    explanation:"NFPA 72 §23.8.5: The system shall produce an alarm at the control unit within 10 seconds of actuation of any initiating device."

  },

  { id:"q101", level:"L2", domain:"Control Units", difficulty:"Intermediate",

    q:"A trouble signal on the FACU must not be capable of being silenced until:",

    options:["The AHJ approves silencing","10 minutes have passed","The fault is corrected OR acknowledged by authorized personnel","Primary power is restored"],

    answer:2, ref:"NFPA 72 §10.6.7",

    explanation:"NFPA 72 §10.6.7: Trouble signals must not be silenced until the fault has been corrected or intentionally acknowledged by responsible personnel."

  },

  { id:"q102", level:"L1", domain:"Control Units", difficulty:"Intermediate",

    q:"When an alarm is silenced at the FACU, which is correct?",

    options:["All outputs reset and system returns to normal","Notification appliances silence but alarm indicators remain active until manually reset","System resets automatically after 5 minutes","Silencing not permitted until AHJ arrives"],

    answer:1, ref:"NFPA 72 §10.6.4",

    explanation:"NFPA 72 §10.6.4: Silencing the audible signal does not reset the system. Alarm indicators remain active until the system is manually reset after investigation."

  },

  // ── SYSTEM INTERFACES ────────────────────────────────────────────────────────

  { id:"q103", level:"L2", domain:"System Interfaces", difficulty:"Intermediate",

    q:"When a sprinkler valve is partially closed (2+ turns from full open), the tamper switch generates:",

    options:["An alarm signal","A supervisory signal","A trouble signal","No signal until fully closed"],

    answer:1, ref:"NFPA 72 §17.16.1",

    explanation:"NFPA 72 §17.16.1: Movement of a control valve more than 2 turns from full-open position must cause a supervisory signal — not an alarm. Full closure also causes supervisory."

  },

  { id:"q104", level:"L2", domain:"System Interfaces", difficulty:"Intermediate",

    q:"Door holders and door release devices on fire doors must confirm on test that they:",

    options:["Open when alarm sounds","Fully close and latch when alarm activates","Hold door open 30 minutes after alarm","Remain open during alarm"],

    answer:1, ref:"NFPA 72 §17.7 / NFPA 80",

    explanation:"Door holders de-energize on alarm allowing spring-loaded doors to close. The test confirms full closure and latching. Doors failing to latch are a deficiency requiring correction."

  },

  { id:"q105", level:"L2", domain:"System Interfaces", difficulty:"Advanced",

    q:"In a clean agent suppression system interface, the typical sequence is:",

    options:["Detector alarm - immediate agent discharge","Detector alarm - pre-discharge warning - time delay - agent discharge","Agent discharge - pre-discharge warning - FACU alarm","Supervisory signal only - agent discharge"],

    answer:1, ref:"NFPA 72 §23.8",

    explanation:"NFPA 72 §23.8: Clean agent systems use detection - pre-discharge alarm - time delay to warn occupants before discharge. This is programmed in the FACU sequence of operations."

  },

  // ── HOUSEHOLD FIRE ALARM ─────────────────────────────────────────────────────

  { id:"q106", level:"L1", domain:"Household Systems", difficulty:"Basic",

    q:"In a dwelling unit, smoke alarms must be installed in all EXCEPT:",

    options:["Every sleeping room","Outside each sleeping area","On every level including basement","Inside every closet"],

    answer:3, ref:"NFPA 72 §29.5.1",

    explanation:"NFPA 72 §29.5.1: Smoke alarms are required in every sleeping room, outside each sleeping area, and on every level including the basement. Closets are not required."

  },

  { id:"q107", level:"L1", domain:"Household Systems", difficulty:"Basic",

    q:"Interconnected smoke alarms in a dwelling must all activate when:",

    options:["All alarms detect smoke simultaneously","Any single alarm activates","The main panel signals all alarms","Two or more alarms activate"],

    answer:1, ref:"NFPA 72 §29.5.4",

    explanation:"NFPA 72 §29.5.4: When multiple smoke alarms are required, activation of any single alarm must cause all interconnected alarms to sound throughout the dwelling."

  },

  { id:"q108", level:"L1", domain:"Household Systems", difficulty:"Intermediate",

    q:"Secondary power for a household smoke alarm must provide at least how many days of standby before 4 min alarm?",

    options:["3 days","5 days","7 days","14 days"],

    answer:2, ref:"NFPA 72 §29.6.1.1",

    explanation:"NFPA 72 §29.6.1.1: Household smoke alarm secondary power must support 7 days of normal operation followed by 4 minutes of alarm — much longer standby than commercial systems."

  },

  { id:"q109", level:"L1", domain:"Household Systems", difficulty:"Basic",

    q:"Single- and multiple-station smoke alarms must be replaced no more than how many years from manufacture?",

    options:["5 years","7 years","10 years","15 years"],

    answer:2, ref:"NFPA 72 §29.8.1.2",

    explanation:"NFPA 72 §29.8.1.2: Smoke alarms must be replaced per manufacturer instructions but in no case more than 10 years from the date of manufacture stamped on the unit."

  },

  { id:"q110", level:"L1", domain:"Household Systems", difficulty:"Basic",

    q:"Smoke alarms must NOT be installed within how many feet of a bathroom door containing a shower or tub?",

    options:["1 ft (0.3 m)","2 ft (0.6 m)","3 ft (0.9 m)","5 ft (1.5 m)"],

    answer:2, ref:"NFPA 72 §29.8.3.3",

    explanation:"NFPA 72 §29.8.3.3: Smoke alarms must not be within 3 ft (0.9 m) of bathroom doors containing a shower or tub due to steam that causes unwanted alarms."

  },

  // ── CODES & STANDARDS ────────────────────────────────────────────────────────

  { id:"q111", level:"both", domain:"Codes and Standards", difficulty:"Basic",

    q:"NFPA 72 is officially titled:",

    options:["National Fire Alarm Installation Standard","National Fire Alarm and Signaling Code","Standard for Fire Detection and Alarm Systems","Fire Alarm System Safety Code"],

    answer:1, ref:"NFPA 72 Title",

    explanation:"NFPA 72 is the National Fire Alarm and Signaling Code. It is the primary reference for the NICET Fire Alarm Systems exam."

  },

  { id:"q112", level:"L2", domain:"Codes and Standards", difficulty:"Intermediate",

    q:"NFPA 101 is referenced by NICET Level 2 primarily because it:",

    options:["Covers fire alarm wiring methods","Defines which occupancy types require fire alarm systems and what level of protection","Governs sprinkler system design","Contains the electrical code for fire alarm circuits"],

    answer:1, ref:"NFPA 101 / NFPA 72 §1.3",

    explanation:"NFPA 101 (Life Safety Code) defines which occupancy classifications require fire alarm systems and what performance level. NFPA 72 then governs how those systems are designed and installed."

  },

  { id:"q113", level:"L2", domain:"Codes and Standards", difficulty:"Intermediate",

    q:"ASME A17.1 is referenced in fire alarm work because it:",

    options:["Governs sprinkler interfaces","Defines elevator installation and recall requirements coordinating with NFPA 72","Covers HVAC duct detector placement","Establishes battery backup requirements"],

    answer:1, ref:"ASME A17.1 / NFPA 72 §29.10",

    explanation:"ASME A17.1 (Safety Code for Elevators) must be read with NFPA 72 §29.10 for Phase 1 and Phase 2 elevator recall and power shunt-trip requirements."

  },

  { id:"q114", level:"L1", domain:"Codes and Standards", difficulty:"Intermediate",

    q:"UL 268 is the listing standard for:",

    options:["Heat detectors","Smoke detectors for fire alarm systems","Fire alarm control units","Notification appliances"],

    answer:1, ref:"UL 268",

    explanation:"UL 268 is the Standard for Smoke Detectors for Fire Alarm Systems. UL 521 covers heat detectors. UL 864 covers fire alarm control units. UL 1971 covers visible notification appliances."

  },

  { id:"q115", level:"L2", domain:"Codes and Standards", difficulty:"Advanced",

    q:"When a fire alarm system is modified, the modified portions must comply with:",

    options:["The edition in effect when the original system was installed","The current edition of NFPA 72","Any edition chosen by the contractor","Only local amendment requirements"],

    answer:1, ref:"NFPA 72 §1.3.2",

    explanation:"NFPA 72 §1.3.2: Modifications, alterations, and additions to existing systems must comply with the current edition. Original portions may remain under their installation edition."

  },

  { id:"q116", level:"L2", domain:"Codes and Standards", difficulty:"Intermediate",

    q:"Which NFPA standard governs ITM of water-based fire protection systems including waterflow devices?",

    options:["NFPA 13","NFPA 25","NFPA 72","NFPA 101"],

    answer:1, ref:"NFPA 25",

    explanation:"NFPA 25 is the Standard for ITM of Water-Based Fire Protection Systems. It governs testing of waterflow switches, valve supervisory switches, and sprinkler system components."

  },

  // ── ADDITIONAL MIXED QUESTIONS ───────────────────────────────────────────────

  { id:"q117", level:"L2", domain:"System Layout", difficulty:"Intermediate",

    q:"A riser diagram for a fire alarm system must show:",

    options:["Equipment cost only","Major components, wiring classes, pathway types, and floor connections","Names of installing technicians","Manufacturer warranty information"],

    answer:1, ref:"NFPA 72 §7.8.2",

    explanation:"NFPA 72 §7.8.2: A riser diagram shows all major system components, wiring classifications, pathway types, floor-by-floor layout, and connection to the supervising station."

  },

  { id:"q118", level:"L1", domain:"Notification Appliances", difficulty:"Basic",

    q:"Public mode audible appliances are designed to alert:",

    options:["Only trained fire alarm personnel","Only the fire department","General building occupants","Maintenance staff only"],

    answer:2, ref:"NFPA 72 §18.4.1",

    explanation:"NFPA 72 §18.4.1: Public mode notification is designed for general building occupants. Private mode is for trained building staff. Different minimum dB levels apply to each mode."

  },

  { id:"q119", level:"L1", domain:"ITM", difficulty:"Intermediate",

    q:"A supervisory signal from a partially closed valve must be transmitted to the supervising station within:",

    options:["30 seconds","90 seconds","200 seconds","300 seconds"],

    answer:2, ref:"NFPA 72 §26.6.3.2.2",

    explanation:"NFPA 72 §26.6.3.2.2: Supervisory signals must transmit within 200 seconds. Alarm signals transmit within 90 seconds."

  },

  { id:"q120", level:"L1", domain:"Control Units", difficulty:"Intermediate",

    q:"Alarm annunciation at the FACU must identify the alarm to within:",

    options:["The entire building","The floor of origin","The zone of origin","The exact device address only"],

    answer:2, ref:"NFPA 72 §10.6.5",

    explanation:"NFPA 72 §10.6.5: Alarm annunciation must identify the alarm to within the zone of origin at minimum. Addressable systems identify the specific device type and location."

  },

  { id:"q121", level:"L2", domain:"Circuits and Pathways", difficulty:"Advanced",

    q:"Minimum conductor size for a fire alarm PLFA circuit per NFPA 70 Article 760 is:",

    options:["22 AWG","18 AWG","16 AWG","14 AWG"],

    answer:1, ref:"NFPA 70 §760.179",

    explanation:"NFPA 70 §760.179: Minimum conductor size for PLFA circuits is 18 AWG. Always verify with the device listing as some devices may require larger conductors for current capacity."

  },

  { id:"q122", level:"L1", domain:"Job Safety", difficulty:"Intermediate",

    q:"Fire alarm PLFA conductors sharing a conduit with 120V power wiring:",

    options:["Is normal practice per NFPA 70","Violates NFPA 70 §760.136 restrictions on mixed wiring","Is acceptable with thicker insulation","Is allowed if the conduit is metal"],

    answer:1, ref:"NFPA 70 §760.136",

    explanation:"NFPA 70 §760.136 prohibits PLFA conductors in the same conduit, outlet box, or raceway as Class 1, power, or lighting circuits (with limited exceptions). This is a code violation."

  },

  { id:"q123", level:"L2", domain:"Acceptance Testing", difficulty:"Advanced",

    q:"After disconnecting primary power during acceptance testing, what must be verified?",

    options:["All devices stop operating","System transfers to battery within 30 seconds and operates normally","Panel resets automatically","Notification appliances turn off"],

    answer:1, ref:"NFPA 72 §10.5.7",

    explanation:"NFPA 72 §10.5.7: On loss of primary power the system must automatically transfer to secondary power within 30 seconds without interruption of service."

  },

  { id:"q124", level:"L2", domain:"System Layout", difficulty:"Advanced",

    q:"A device schedule in shop drawings must include all EXCEPT:",

    options:["Device type and model number","Device address","The installer's hourly rate","Zone and circuit assignment"],

    answer:2, ref:"NFPA 72 §7.8.2",

    explanation:"The device schedule includes device type, model, address, zone, circuit, and special functions. Labor rates are not a code document requirement."

  },

  { id:"q125", level:"L1", domain:"Power Supplies", difficulty:"Intermediate",

    q:"Which battery type is most commonly used in commercial fire alarm systems as secondary power?",

    options:["Lithium-ion","Nickel-cadmium (NiCd)","Sealed lead-acid (VRLA/SLA)","Carbon-zinc"],

    answer:2, ref:"NFPA 72 §10.5.6",

    explanation:"Sealed lead-acid (VRLA/SLA) batteries are the most common secondary power source in commercial fire alarm systems due to their reliability, maintenance-free design, and cost."

  },

  { id:"q126", level:"L2", domain:"System Interfaces", difficulty:"Intermediate",

    q:"Elevator recall Phase 1 returns cars to which floor?",

    options:["Floor above the alarm","Floor below the alarm","Main lobby floor, or alternate designated floor if lobby smoke is detected","Top floor"],

    answer:2, ref:"NFPA 72 §29.10 / ASME A17.1",

    explanation:"Phase 1 recall returns cars to the main lobby (first) floor. If the main lobby smoke detector activates, cars are recalled to an alternate floor designated in the system design."

  },

  { id:"q127", level:"L1", domain:"Definitions", difficulty:"Basic",

    q:"A notification appliance circuit (NAC) connects:",

    options:["Smoke detectors to the control panel","The control panel to the supervising station","Audible and visible notification appliances to the control panel","Manual pull stations to the control panel"],

    answer:2, ref:"NFPA 72 §3.3.152",

    explanation:"NFPA 72 §3.3.152: A NAC (Notification Appliance Circuit) connects the notification appliances — horns, bells, strobes, combination units — to the fire alarm control unit."

  },

  { id:"q128", level:"L1", domain:"Circuits and Pathways", difficulty:"Intermediate",

    q:"A Class A IDC with a single open fault still allows devices to be monitored because:",

    options:["Devices have internal batteries","The return conductor provides a path around the fault","The panel broadcasts a wireless backup signal","All devices are individually fused"],

    answer:1, ref:"NFPA 72 §12.3.1",

    explanation:"NFPA 72 §12.3.1: The return conductor in a Class A circuit means devices on both sides of an open fault can still communicate with the panel through the return path."

  },

  { id:"q129", level:"L2", domain:"ECS", difficulty:"Intermediate",

    q:"Voice/EVAC intelligibility measurements must be taken at a minimum of one location per:",

    options:["500 sq ft","1,000 sq ft","2,000 sq ft","5,000 sq ft"],

    answer:1, ref:"NFPA 72 §24.4.2.2",

    explanation:"NFPA 72 §24.4.2.2: STI/STIPA measurements must be at a minimum of one location per 1,000 sq ft of floor area."

  },

  { id:"q130", level:"L2", domain:"ECS", difficulty:"Intermediate",

    q:"In a Mass Notification System, MNS messages take priority over all other fire alarm signals EXCEPT:",

    options:["Supervisory signals","Trouble signals","The evacuation alarm signal","HVAC shutdown signals"],

    answer:2, ref:"NFPA 72 §24.3.8",

    explanation:"NFPA 72 §24.3.8: MNS takes priority over all other fire alarm signals except the evacuation alarm signal, which cannot be overridden."

  },

  { id:"q131", level:"L1", domain:"Notification Appliances", difficulty:"Intermediate",

    q:"The 520 Hz low-frequency sleeping area signal is effective primarily because:",

    options:["It is louder than standard horn frequencies","It penetrates closed doors better","Research shows it wakes sleeping occupants more effectively, especially those with hearing loss","It is required by OSHA for sleeping areas"],

    answer:2, ref:"NFPA 72 §18.4.5 / Research basis",

    explanation:"NFPA 72 §18.4.5: The 520 Hz square-wave signal was adopted based on research showing it more effectively awakens sleeping persons — especially older adults and those with partial hearing loss."

  },

  { id:"q132", level:"L2", domain:"ITM", difficulty:"Advanced",

    q:"A dry-pipe waterflow alarm test — opening the ITC — did not alarm within 90 seconds. Most likely cause:",

    options:["Notification appliances too loud","Retard device set longer than 90 seconds or malfunctioning","Smoke detectors need replacement","Battery fully discharged"],

    answer:1, ref:"NFPA 72 §17.12.3 / NFPA 25",

    explanation:"The retard device must not delay alarm beyond 90 seconds per NFPA 72 §17.12.3. Failure to alarm within 90 seconds means the retard is set too long or malfunctioning — a maintenance deficiency."

  },

  { id:"q133", level:"L2", domain:"ITM", difficulty:"Advanced",

    q:"Testing a Class B IDC: opening the circuit does NOT produce a trouble signal within 200 seconds. Most likely cause:",

    options:["Smoke detectors are faulty","EOL resistor is missing or improperly installed","Notification appliances need replacement","Battery voltage too high"],

    answer:1, ref:"NFPA 72 §12.3.2",

    explanation:"If opening a Class B circuit fails to cause a trouble signal, the EOL resistor is likely missing, wrong value, or bypassed. Without it, the panel cannot detect an open circuit."

  },

  { id:"q134", level:"L1", domain:"Control Units", difficulty:"Intermediate",

    q:"An FACU used in a fire alarm system must be:",

    options:["Manufactured in the USA","Listed for fire alarm service under UL 864 or equivalent","Approved by the building owner only","In a locked room accessible only to the AHJ"],

    answer:1, ref:"NFPA 72 §10.3 / UL 864",

    explanation:"NFPA 72 §10.3: The FACU must be listed for the purpose. UL 864 is the primary listing standard for fire alarm control units."

  },

  { id:"q135", level:"L1", domain:"ITM", difficulty:"Intermediate",

    q:"How often must emergency voice/alarm communication (EVAC) systems be functionally tested?",

    options:["Monthly","Quarterly","Semiannually","Annually"],

    answer:3, ref:"NFPA 72 Table 14.4.2.2",

    explanation:"NFPA 72 Table 14.4.2.2: EVAC systems require annual functional testing including amplifiers, speakers, microphones, and intelligibility verification."

  },

  { id:"q136", level:"L1", domain:"Smoke Detectors", difficulty:"Intermediate",

    q:"Smoke detectors used in areas with temperatures below 32 deg F must be:",

    options:["Ionization type only","Photoelectric type only","Listed for the low-temperature environment","Replaced monthly"],

    answer:2, ref:"NFPA 72 §29.8.2",

    explanation:"NFPA 72 §29.8.2: Areas outside 32 to 100 deg F (0 to 38 deg C) require detectors specifically listed for that temperature environment."

  },

  { id:"q137", level:"L2", domain:"Acceptance Testing", difficulty:"Intermediate",

    q:"Before acceptance testing begins, which party does NOT need to be notified?",

    options:["The supervising station","The local fire department","The building occupants' insurance broker","The AHJ"],

    answer:2, ref:"NFPA 72 §14.4.1.1",

    explanation:"NFPA 72 §14.4.1.1: Notify the supervising station, AHJ, fire department, and building owner before testing. The insurance broker is not a required notification party."

  },

  { id:"q138", level:"L2", domain:"Acceptance Testing", difficulty:"Intermediate",

    q:"If a deficiency is found during acceptance testing, the technician should:",

    options:["Leave the system in service and note it only","Correct it before acceptance, or document and get AHJ approval for conditional acceptance","Accept the system with no notation","Leave correction to the building owner"],

    answer:1, ref:"NFPA 72 §14.4.1.3",

    explanation:"NFPA 72 §14.4.1.3: Deficiencies must be corrected. The system should not be accepted until resolved, unless the AHJ grants conditional acceptance with a documented correction plan."

  },

  { id:"q139", level:"L1", domain:"Notification Appliances", difficulty:"Intermediate",

    q:"Where voice evacuation is used, voice messages must be:",

    options:["Pre-recorded only","Live voice only","Intelligible — understandable as intended","Transmitted only in English"],

    answer:2, ref:"NFPA 72 §24.4.1",

    explanation:"NFPA 72 §24.4.1: Voice messages must be intelligible regardless of whether pre-recorded, synthesized, or live. STI of at least 0.45 must be achieved."

  },

  { id:"q140", level:"L1", domain:"Definitions", difficulty:"Intermediate",

    q:"When a sprinkler control valve is found fully closed during a visual inspection, the technician should:",

    options:["Reset the tamper switch","Immediately notify the building owner and AHJ — this is a severe impairment","Leave it as a sprinkler system issue","Only document it in the inspection report"],

    answer:1, ref:"NFPA 72 §10.7 / NFPA 25",

    explanation:"A fully closed valve is a severe impairment. The building owner and AHJ must be notified immediately. A fire watch is typically required. This is an emergency condition."

  },

  { id:"q141", level:"both", domain:"Electricity", difficulty:"Intermediate",

    q:"In a series circuit: R1=5 ohms, R2=10 ohms, R3=15 ohms, V=30V. Power consumed is:",

    options:["15 W","30 W","45 W","60 W"],

    answer:1, ref:"P = V x I / P = V squared / R",

    explanation:"Total R = 5+10+15 = 30 ohms. I = 30/30 = 1 A. P = V x I = 30 x 1 = 30 W."

  },

  { id:"q142", level:"L1", domain:"ITM", difficulty:"Basic",

    q:"Minimum frequency for visual inspection of notification appliances is:",

    options:["Weekly","Monthly","Quarterly","Annually"],

    answer:1, ref:"NFPA 72 Table 14.3.1",

    explanation:"NFPA 72 Table 14.3.1: Notification appliances require monthly visual inspection to verify they are present, unobstructed, and show no obvious physical damage."

  },

  { id:"q143", level:"L2", domain:"System Layout", difficulty:"Advanced",

    q:"12 AWG wire (1.588 ohm/1000 ft) runs 500 ft one-way with 3.0 A load. Voltage drop is:",

    options:["1.59 V","2.38 V","4.76 V","9.53 V"],

    answer:2, ref:"Vdrop = 2 x L x (R/1000) x I",

    explanation:"Vdrop = 2 x 500 x (1.588/1000) x 3.0 = 1000 x 0.001588 x 3.0 = 1.588 x 3.0 = 4.76 V."

  },

  { id:"q144", level:"L2", domain:"Power Supplies", difficulty:"Advanced",

    q:"High-rise system: 1.0 A standby and 8.0 A alarm. Minimum battery AH (with 1.2 safety factor) is:",

    options:["27.2 AH","29.6 AH","32.0 AH","34.4 AH"],

    answer:2, ref:"NFPA 72 §10.5.7.3",

    explanation:"High-rise: [(1.0 x 24) + (8.0 x 15/60)] x 1.2 = [24 + 2.0] x 1.2 = 26 x 1.2 = 31.2 AH. Select next available size: 32.0 AH."

  },

  { id:"q145", level:"L1", domain:"Power Supplies", difficulty:"Intermediate",

    q:"The primary power for a fire alarm system must come from:",

    options:["Any available branch circuit","A dedicated branch circuit","A generator-only supply","The emergency lighting panel"],

    answer:1, ref:"NFPA 72 §10.5.3",

    explanation:"NFPA 72 §10.5.3: The primary power must come from a dedicated branch circuit. No other loads on this circuit. Must be labeled FIRE ALARM at the panel."

  },

  { id:"q146", level:"L2", domain:"System Interfaces", difficulty:"Intermediate",

    q:"A pre-action sprinkler system activates when:",

    options:["Waterflow switch activates only","Smoke detector activates only","Fire alarm detection device activates, causing the pre-action valve to flood the piping","AHJ approval only"],

    answer:2, ref:"NFPA 72 §17.11",

    explanation:"NFPA 72 §17.11: In a single-interlock pre-action system, activation of a fire detection device sends signal to the FACU, which opens the pre-action valve to flood the piping with water."

  },

  { id:"q147", level:"L1", domain:"Heat Detectors", difficulty:"Basic",

    q:"The maximum spacing between heat detectors on a smooth 10 ft (3.0 m) ceiling with a listed 50 ft spacing is:",

    options:["25 ft (7.6 m)","40 ft (12.2 m)","50 ft (15.2 m)","60 ft (18.3 m)"],

    answer:2, ref:"NFPA 72 §29.6.4",

    explanation:"At or below 10 ft ceiling height, no spacing correction is required. Maximum spacing equals the listed spacing: 50 ft. Above 10 ft requires spacing reduction per NFPA 72 Table 29.6.4.1."

  },

  { id:"q148", level:"L2", domain:"Codes and Standards", difficulty:"Advanced",

    q:"PLFA conductors may be installed without conduit in many applications because:",

    options:["They carry very low current","Listed FPLR or FPLP cable has inherent power limitations reducing fire and shock hazards","They are shielded from interference","The AHJ always approves it"],

    answer:1, ref:"NFPA 70 §760.139",

    explanation:"NFPA 70 §760.139: Listed FPLR (riser-rated) or FPLP (plenum-rated) cables for PLFA circuits are permitted without conduit in many locations because the power source output is inherently limited."

  },

  { id:"q149", level:"L1", domain:"Notification Appliances", difficulty:"Intermediate",

    q:"In a room measuring 55 ft x 55 ft, the minimum wall-mounted strobe intensity required is:",

    options:["60 cd","95 cd","110 cd","177 cd"],

    answer:2, ref:"NFPA 72 Table 18.5.4.3.1(a)",

    explanation:"Per NFPA 72 Table 18.5.4.3.1(a), a 55x55 ft room requires a minimum 110 cd strobe. A 95 cd unit only covers up to 50x50 ft. Sleeping area minimum is also 110 cd."

  },

  { id:"q150", level:"L2", domain:"ITM", difficulty:"Advanced",

    q:"The most likely reason a Class B IDC open fault test fails to produce a trouble signal is:",

    options:["Smoke detectors are faulty","The EOL resistor is missing or bypassed","Notification appliances are too loud","Battery voltage is too high"],

    answer:1, ref:"NFPA 72 §12.3.2",

    explanation:"Without the EOL resistor, the panel cannot detect an open circuit because there is no reference resistance. The fault must change the measured resistance from a known value to trigger the trouble signal."

  },

];

const REFERENCE_TABLES = [

  {

    title: "Notification Appliance — Strobe cd Requirements by Room Size",

    ref: "NFPA 72 Table 18.5.4.3.1(a)",

    note: "For wall-mounted strobes. Room must not exceed the listed dimensions.",

    headers: ["Maximum Room Size (ft)", "Minimum Intensity (cd)"],

    rows: [

      ["20 × 20", "15 cd"],

      ["28 × 28", "30 cd"],

      ["30 × 30", "34 cd"],

      ["35 × 35", "60 cd"],

      ["40 × 40", "60 cd"],

      ["45 × 45", "95 cd"],

      ["50 × 50", "95 cd"],

      ["55 × 55", "110 cd"],

      ["Sleeping areas (any size)", "110 cd minimum"],

    ]

  },

  {

    title: "ITM Frequency Summary",

    ref: "NFPA 72 Tables 14.3.1 and 14.4.2.2",

    note: "AHJ may require more frequent testing. These are minimums.",

    headers: ["Component", "Visual Inspection", "Functional Test"],

    rows: [

      ["Fire Alarm Control Unit (FACU)", "Monthly", "Annually"],

      ["Remote Annunciators", "Monthly", "Annually"],

      ["Manual Pull Stations", "Monthly", "Annually"],

      ["Valve Supervisory Switches", "Monthly", "Annually"],

      ["Smoke Detectors", "Quarterly", "Annually"],

      ["Heat Detectors", "Quarterly", "Annually"],

      ["Duct Smoke Detectors", "Monthly", "Annually"],

      ["Notification Appliances (audible)", "Monthly", "Annually"],

      ["Notification Appliances (strobe)", "Monthly", "Annually"],

      ["Batteries — Lead Acid / NiCd", "Monthly", "Quarterly (V&I) + Annual load"],

      ["Waterflow Alarm Devices", "Quarterly", "Quarterly"],

      ["Elevator Recall", "Monthly (visual)", "Annually"],

      ["Door Releasing Devices", "Monthly", "Annually"],

      ["Emergency Voice / EVAC", "Monthly", "Annually"],

      ["Initiating Device Circuits", "Monthly", "Annually"],

    ]

  },

  {

    title: "Pathway Classification Summary",

    ref: "NFPA 72 Chapter 12",

    note: "Class A and B are the most tested on NICET exams.",

    headers: ["Class", "Open Fault", "Ground Fault", "Normal Op.", "Use"],

    rows: [

      ["Class A", "Continues (return path)", "Trouble signal, continues", "Yes", "High reliability — SLC, critical NAC"],

      ["Class B", "Disabled beyond fault", "Trouble signal", "Yes", "Standard NAC, SLC in many systems"],

      ["Class C", "Per engineering analysis", "Per analysis", "Yes", "Performance-based systems"],

      ["Class D", "Per listing", "Per listing", "Yes", "Single-station interconnect"],

      ["Class E", "Per listing (wireless)", "N/A", "Yes", "Low-power radio systems"],

      ["Class N", "None required", "None required", "Yes", "Non-life safety auxiliary"],

    ]

  },

  {

    title: "Signal Timing Requirements",

    ref: "NFPA 72 §26.6",

    note: "Critical values for both Level 1 and Level 2 exams.",

    headers: ["Signal Type", "Maximum Time", "Code Reference"],

    rows: [

      ["Alarm → FACU response", "10 seconds", "NFPA 72 §23.8.5"],

      ["Alarm → supervising station", "90 seconds", "NFPA 72 §26.6.3.2"],

      ["Supervisory → supervising station", "200 seconds", "NFPA 72 §26.6.3.2"],

      ["Trouble → FACU indication", "200 seconds", "NFPA 72 §10.12"],

      ["Trouble → supervising station", "200 seconds", "NFPA 72 §26.6.3.2"],

      ["Waterflow alarm", "90 seconds max retard", "NFPA 72 §17.12.3"],

      ["Primary to secondary power transfer", "30 seconds", "NFPA 72 §10.5.7"],

      ["Suppression pre-discharge alarm", "Per design — typically 30 sec", "NFPA 72 §23.8"],

    ]

  },

  {

    title: "Common Wire Resistance (Copper)",

    ref: "NFPA 70 / Standard Wire Tables",

    note: "Used in voltage drop calculations. Larger AWG number = smaller, higher-resistance wire.",

    headers: ["AWG", "Resistance (Ω/1000 ft)", "Common Use in Fire Alarm"],

    rows: [

      ["12 AWG", "1.588 Ω/1000 ft", "High-current NAC, large systems"],

      ["14 AWG", "2.525 Ω/1000 ft", "NAC circuits, longer runs"],

      ["16 AWG", "4.016 Ω/1000 ft", "Shorter NAC runs, SLC"],

      ["18 AWG", "6.385 Ω/1000 ft", "Most common — SLC, short NAC runs"],

      ["22 AWG", "16.14 Ω/1000 ft", "Short signaling circuits only"],

    ]

  },

];



// ─── COMPONENT: STUDY CARD ────────────────────────────────────────────────────

function StudyCard({ topic }) {

  const [open, setOpen] = useState(false);

  return (

    <div className="card-hover" onClick={() => setOpen(o => !o)} style={{

      background: "#111827", border: "1px solid #1e2433", borderRadius: 10,

      padding: "16px 18px", cursor: "pointer", userSelect: "none",

    }}>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }}>

        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>

          <span style={{ fontSize: 20 }}>{topic.icon}</span>

          <div>

            <div style={{ fontSize: 12, color: "#6b7280", marginBottom: 2, fontFamily: "'JetBrains Mono', monospace" }}>{topic.category}</div>

            <div style={{ fontSize: 14, fontWeight: 700, color: "#f1f5f9" }}>{topic.title}</div>

          </div>

        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>

          <span className="tag" style={{ background: topic.level === "L1" ? "#f9731622" : topic.level === "L2" ? "#3b82f622" : "#8b5cf622", color: topic.level === "L1" ? "#f97316" : topic.level === "L2" ? "#60a5fa" : "#a78bfa" }}>

            {topic.level === "both" ? "L1+L2" : topic.level}

          </span>

          <span style={{ color: "#6b7280", fontSize: 14 }}>{open ? "▲" : "▼"}</span>

        </div>

      </div>

      {open && (

        <div className="fade-up" style={{ marginTop: 16, display: "flex", flexDirection: "column", gap: 8 }}>

          {topic.content.map((item, i) => (

            <div key={i} style={{ background: "#0f1319", border: "1px solid #1e2433", borderRadius: 8, padding: "12px 14px" }}>

              <div style={{ fontSize: 13, fontWeight: 700, color: "#f97316", marginBottom: 4, fontFamily: "'JetBrains Mono', monospace" }}>{item.term}</div>

              <div style={{ fontSize: 13, color: "#94a3b8", lineHeight: 1.65 }}>{item.def}</div>

            </div>

          ))}

        </div>

      )}

    </div>

  );

}



// ─── COMPONENT: FLASHCARD ─────────────────────────────────────────────────────

function FlashcardDeck({ deck }) {

  const [idx, setIdx] = useState(0);

  const [flipped, setFlipped] = useState(false);

  const [known, setKnown] = useState(new Set());

  const card = deck.cards[idx];

  const total = deck.cards.length;



  function next() { setFlipped(false); setTimeout(() => setIdx(i => (i + 1) % total), 120); }

  function prev() { setFlipped(false); setTimeout(() => setIdx(i => (i - 1 + total) % total), 120); }

  function markKnown() { setKnown(k => { const n = new Set(k); n.has(idx) ? n.delete(idx) : n.add(idx); return n; }); }



  return (

    <div>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>

        <div style={{ fontSize: 13, color: "#6b7280", fontFamily: "'JetBrains Mono', monospace" }}>

          Card <span style={{ color: "#f97316" }}>{idx + 1}</span> / {total}

        </div>

        <div style={{ display: "flex", gap: 6 }}>

          <span className="tag" style={{ background: "#16a34a22", color: "#4ade80" }}>{known.size} Known</span>

          <span className="tag" style={{ background: "#dc262622", color: "#f87171" }}>{total - known.size} Review</span>

        </div>

      </div>

      <div onClick={() => setFlipped(f => !f)} style={{

        background: flipped ? "#0c1a2e" : "#111827",

        border: `2px solid ${flipped ? "#3b82f6" : "#1e2433"}`,

        borderRadius: 14, padding: "32px 28px", cursor: "pointer",

        minHeight: 180, display: "flex", flexDirection: "column", justifyContent: "center",

        transition: "all .2s", textAlign: "center",

      }}>

        <div style={{ fontSize: 11, color: "#6b7280", fontFamily: "'JetBrains Mono', monospace", marginBottom: 12, letterSpacing: ".05em" }}>

          {flipped ? "ANSWER" : "QUESTION — tap to reveal"}

        </div>

        <div style={{ fontSize: 15, color: flipped ? "#60a5fa" : "#f1f5f9", lineHeight: 1.7, fontWeight: flipped ? 400 : 600 }}>

          {flipped ? card.a : card.q}

        </div>

        {flipped && card.a.includes("NFPA") && (

          <div style={{ marginTop: 12, fontSize: 11, color: "#f97316", fontFamily: "'JetBrains Mono', monospace" }}>{card.a.match(/NFPA[^)]+/)?.[0]}</div>

        )}

      </div>

      <div style={{ display: "flex", gap: 10, marginTop: 14 }}>

        <button onClick={prev} style={{ flex: 1, padding: "10px", background: "#111827", border: "1px solid #1e2433", borderRadius: 8, color: "#94a3b8", cursor: "pointer", fontFamily: "'JetBrains Mono', monospace", fontSize: 13 }}>← Prev</button>

        <button onClick={markKnown} style={{ flex: 1, padding: "10px", background: known.has(idx) ? "#16a34a22" : "#0f1319", border: `1px solid ${known.has(idx) ? "#16a34a" : "#1e2433"}`, borderRadius: 8, color: known.has(idx) ? "#4ade80" : "#94a3b8", cursor: "pointer", fontFamily: "'JetBrains Mono', monospace", fontSize: 13 }}>

          {known.has(idx) ? "✓ Known" : "Mark Known"}

        </button>

        <button onClick={next} style={{ flex: 1, padding: "10px", background: "#111827", border: "1px solid #1e2433", borderRadius: 8, color: "#94a3b8", cursor: "pointer", fontFamily: "'JetBrains Mono', monospace", fontSize: 13 }}>Next →</button>

      </div>

    </div>

  );

}



// ─── COMPONENT: PRACTICE QUIZ ────────────────────────────────────────────────

function PracticeQuiz({ questions }) {

  const [answers, setAnswers] = useState({});

  const [revealed, setRevealed] = useState({});

  const [filter, setFilter] = useState("all");



  const filtered = useMemo(() => {

    if (filter === "all") return questions;

    if (filter === "L1") return questions.filter(q => q.level === "L1" || q.level === "both");

    if (filter === "L2") return questions.filter(q => q.level === "L2" || q.level === "both");

    return questions.filter(q => q.difficulty === filter);

  }, [filter, questions]);



  const score = Object.keys(revealed).filter(id => answers[id] === questions.find(q => q.id === id)?.answer).length;

  const attempted = Object.keys(revealed).length;



  return (

    <div>

      <div style={{ display: "flex", gap: 8, marginBottom: 20, flexWrap: "wrap", alignItems: "center" }}>

        <span style={{ fontSize: 12, color: "#6b7280", fontFamily: "'JetBrains Mono', monospace" }}>FILTER:</span>

        {["all", "L1", "L2", "Basic", "Intermediate", "Advanced"].map(f => (

          <button key={f} onClick={() => setFilter(f)} style={{

            padding: "5px 12px", borderRadius: 6, border: `1px solid ${filter === f ? "#f97316" : "#1e2433"}`,

            background: filter === f ? "#f9731622" : "transparent", color: filter === f ? "#f97316" : "#6b7280",

            fontSize: 12, cursor: "pointer", fontFamily: "'JetBrains Mono', monospace",

          }}>{f}</button>

        ))}

        {attempted > 0 && (

          <span style={{ marginLeft: "auto", fontSize: 13, color: "#6b7280", fontFamily: "'JetBrains Mono', monospace" }}>

            Score: <span style={{ color: score / attempted >= 0.7 ? "#4ade80" : "#f87171", fontWeight: 700 }}>{score}/{attempted}</span>

          </span>

        )}

      </div>



      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>

        {filtered.map((q, qi) => {

          const chosen = answers[q.id];

          const isRevealed = revealed[q.id];

          const isCorrect = chosen === q.answer;

          return (

            <div key={q.id} className="fade-up" style={{

              background: "#111827", border: `1px solid ${isRevealed ? (isCorrect ? "#16a34a" : "#dc2626") : "#1e2433"}`,

              borderRadius: 12, padding: "20px", animationDelay: (qi * 0.04) + "s",

            }}>

              <div style={{ display: "flex", gap: 10, marginBottom: 14, flexWrap: "wrap" }}>

                <span className="tag" style={{ background: "#f9731622", color: "#f97316" }}>Q{qi + 1}</span>

                <span className="tag" style={{ background: "#1e2433", color: "#94a3b8" }}>{q.domain}</span>

                <span className="tag" style={{ background: q.difficulty === "Basic" ? "#16a34a22" : q.difficulty === "Intermediate" ? "#f9731622" : "#dc262622", color: q.difficulty === "Basic" ? "#4ade80" : q.difficulty === "Intermediate" ? "#f97316" : "#f87171" }}>{q.difficulty}</span>

                <span className="tag" style={{ background: "#1e2433", color: "#6b7280" }}>{q.level}</span>

              </div>

              <div style={{ fontSize: 14, color: "#f1f5f9", fontWeight: 600, marginBottom: 14, lineHeight: 1.6 }}>{q.q}</div>

              <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 14 }}>

                {q.options.map((opt, oi) => {

                  let bg = "#0f1319", border = "#1e2433", color = "#94a3b8";

                  if (isRevealed) {

                    if (oi === q.answer) { bg = "#16a34a22"; border = "#16a34a"; color = "#4ade80"; }

                    else if (oi === chosen && chosen !== q.answer) { bg = "#dc262622"; border = "#dc2626"; color = "#f87171"; }

                  } else if (oi === chosen) { bg = "#f9731622"; border = "#f97316"; color = "#f97316"; }

                  return (

                    <button key={oi} onClick={() => !isRevealed && setAnswers(a => ({ ...a, [q.id]: oi }))} style={{

                      padding: "10px 14px", background: bg, border: `1px solid ${border}`,

                      borderRadius: 8, color, fontSize: 13, cursor: isRevealed ? "default" : "pointer",

                      textAlign: "left", fontFamily: "inherit", lineHeight: 1.5,

                    }}>

                      <span style={{ fontFamily: "'JetBrains Mono', monospace", marginRight: 8, color: "#6b7280" }}>{String.fromCharCode(65 + oi)}.</span>

                      {opt}

                    </button>

                  );

                })}

              </div>

              <div style={{ display: "flex", gap: 10, alignItems: "center" }}>

                {!isRevealed ? (

                  <button onClick={() => chosen !== undefined && setRevealed(r => ({ ...r, [q.id]: true }))} disabled={chosen === undefined} style={{

                    padding: "8px 18px", background: chosen !== undefined ? "#f97316" : "#1e2433",

                    border: "none", borderRadius: 8, color: chosen !== undefined ? "#000" : "#6b7280",

                    fontSize: 13, cursor: chosen !== undefined ? "pointer" : "not-allowed",

                    fontFamily: "'JetBrains Mono', monospace", fontWeight: 700,

                  }}>Check Answer</button>

                ) : (

                  <div style={{ flex: 1 }}>

                    <div style={{ fontSize: 12, color: "#6b7280", fontFamily: "'JetBrains Mono', monospace", marginBottom: 6 }}>REF: {q.ref}</div>

                    <div style={{ fontSize: 13, color: "#94a3b8", lineHeight: 1.65, background: "#0f1319", padding: "10px 12px", borderRadius: 8, borderLeft: "3px solid #f97316" }}>

                      {q.explanation}

                    </div>

                  </div>

                )}

              </div>

            </div>

          );

        })}

      </div>

    </div>

  );

}



// ─── COMPONENT: REFERENCE TABLE ───────────────────────────────────────────────

function RefTable({ table }) {

  const [open, setOpen] = useState(false);

  return (

    <div className="card-hover" style={{ background: "#111827", border: "1px solid #1e2433", borderRadius: 10, overflow: "hidden" }}>

      <div onClick={() => setOpen(o => !o)} style={{ padding: "14px 18px", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center" }}>

        <div>

          <div style={{ fontSize: 14, fontWeight: 700, color: "#f1f5f9" }}>{table.title}</div>

          <div style={{ fontSize: 11, color: "#f97316", fontFamily: "'JetBrains Mono', monospace", marginTop: 2 }}>{table.ref}</div>

        </div>

        <span style={{ color: "#6b7280" }}>{open ? "▲" : "▼"}</span>

      </div>

      {open && (

        <div className="fade-up">

          {table.note && <div style={{ padding: "0 18px 10px", fontSize: 12, color: "#6b7280", fontStyle: "italic" }}>{table.note}</div>}

          <div style={{ overflowX: "auto" }}>

            <table>

              <thead><tr>{table.headers.map((h, i) => <th key={i}>{h}</th>)}</tr></thead>

              <tbody>{table.rows.map((row, i) => <tr key={i}>{row.map((cell, j) => <td key={j} style={{ color: j === 0 ? "#f1f5f9" : "#94a3b8" }}>{cell}</td>)}</tr>)}</tbody>

            </table>

          </div>

        </div>

      )}

    </div>

  );

}



// ─── MAIN APP ─────────────────────────────────────────────────────────────────



// ─────────────────────────────────────────────────────────────────────────────

// AD COMPONENTS

// Replace slot IDs with your real AdSense slot numbers from adsense.google.com

// ─────────────────────────────────────────────────────────────────────────────



// Pushes a new AdSense ad each time it mounts

function AdUnit({ slot, format = "auto", style = {} }) {

  const adRef = React.useRef(null);

  React.useEffect(() => {

    try {

      if (window.adsbygoogle && adRef.current) {

        window.adsbygoogle.push({});

      }

    } catch (e) {}

  }, []);

  return (

    <div style={{ textAlign: "center", ...style }}>

      <ins

        ref={adRef}

        className="adsbygoogle"

        style={{ display: "block", ...style }}

        data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"  // ← your Publisher ID

        data-ad-slot={slot}

        data-ad-format={format}

        data-full-width-responsive="true"

      />

    </div>

  );

}



// ── Banner ad — sits at top of content area, non-intrusive horizontal bar

function BannerAd() {

  return (

    <div style={{

      background: "#0d1117",

      border: "1px solid #1e2433",

      borderRadius: 8,

      padding: "6px",

      marginBottom: 20,

      textAlign: "center",

      minHeight: 90,

    }}>

      <div style={{ fontSize: 9, color: "#374151", fontFamily: "monospace", marginBottom: 4 }}>

        ADVERTISEMENT

      </div>

      {/* Replace SLOT_BANNER_ID with your AdSense horizontal banner slot (728×90 or responsive) */}

      <AdUnit slot="SLOT_BANNER_ID" format="horizontal" style={{ minHeight: 90 }} />

    </div>

  );

}



// ── Between-question ad — shows after every 10 questions answered

function InterstitialAd({ onClose }) {

  const [seconds, setSeconds] = React.useState(5);

  React.useEffect(() => {

    if (seconds <= 0) return;

    const t = setTimeout(() => setSeconds(s => s - 1), 1000);

    return () => clearTimeout(t);

  }, [seconds]);

  return (

    <div style={{

      position: "fixed", inset: 0, background: "#000000cc",

      zIndex: 9999, display: "flex", alignItems: "center", justifyContent: "center",

      padding: 20,

    }}>

      <div style={{

        background: "#111827", border: "2px solid #f97316",

        borderRadius: 16, padding: 24, maxWidth: 520, width: "100%",

        textAlign: "center",

      }}>

        <div style={{ fontSize: 11, color: "#6b7280", fontFamily: "monospace", marginBottom: 8 }}>

          ADVERTISEMENT — supports free access to this study tool

        </div>

        {/* Replace SLOT_INTERSTITIAL_ID with your AdSense rectangle slot (300×250) */}

        <AdUnit slot="SLOT_INTERSTITIAL_ID" format="rectangle" style={{ minHeight: 250, marginBottom: 16 }} />

        <button

          onClick={onClose}

          disabled={seconds > 0}

          style={{

            padding: "12px 32px",

            background: seconds > 0 ? "#1e2433" : "linear-gradient(135deg,#f97316,#ef4444)",

            border: "none", borderRadius: 10,

            color: seconds > 0 ? "#6b7280" : "#fff",

            fontWeight: 800, fontSize: 15,

            cursor: seconds > 0 ? "not-allowed" : "pointer",

            fontFamily: "monospace",

          }}

        >

          {seconds > 0 ? `Continue in ${seconds}s` : "Continue Studying →"}

        </button>

        <div style={{ marginTop: 10, fontSize: 11, color: "#374151" }}>

          Ads keep this tool free for all fire alarm techs

        </div>

      </div>

    </div>

  );

}



// ── Sidebar ad — right rail on desktop, hidden on mobile

function SidebarAd() {

  return (

    <div style={{ width: 160, flexShrink: 0 }} className="sidebar-ad">

      <div style={{

        position: "sticky", top: 80,

        background: "#0d1117", border: "1px solid #1e2433",

        borderRadius: 8, padding: 6, textAlign: "center",

      }}>

        <div style={{ fontSize: 9, color: "#374151", fontFamily: "monospace", marginBottom: 4 }}>AD</div>

        {/* Replace SLOT_SIDEBAR_ID with your AdSense vertical slot (160×600) */}

        <AdUnit slot="SLOT_SIDEBAR_ID" format="vertical" style={{ minHeight: 600, width: 160 }} />

      </div>

    </div>

  );

}



// ─────────────────────────────────────────────────────────────────────────────

// MAIN APP

// ─────────────────────────────────────────────────────────────────────────────

export default function App() {

  const [screen, setScreen] = React.useState("home");

  const [level, setLevel] = React.useState("both");

  const [fcDeck, setFcDeck] = React.useState(0);

  const [showInterstitial, setShowInterstitial] = React.useState(false);

  const [answeredCount, setAnsweredCount] = React.useState(0);

  const [isPro, setIsPro] = React.useState(false); // future: unlock via payment



  const filteredTopics = React.useMemo(() =>

    STUDY_TOPICS.filter(t => level === "both" || t.level === level || t.level === "both"),

    [level]

  );

  const filteredQuestions = React.useMemo(() =>

    PRACTICE_QUESTIONS.filter(q => level === "both" || q.level === level || q.level === "both"),

    [level]

  );



  // Fire interstitial every 10 answered questions

  function onQuestionAnswered() {

    const next = answeredCount + 1;

    setAnsweredCount(next);

    if (!isPro && next % 10 === 0) {

      setShowInterstitial(true);

    }

  }



  const SECTIONS = [

    { id:"outline", label:"Exam Outline",    icon:"📋", desc:"Official NICET task domains & exam weights",   color:"#f97316" },

    { id:"study",   label:"Study Guide",      icon:"📖", desc:"16 topic sections — definitions, rules, code", color:"#3b82f6" },

    { id:"flash",   label:"Flashcards",       icon:"🃏", desc:"42 cards across 3 decks — flip to reveal",     color:"#8b5cf6" },

    { id:"quiz",    label:"Practice Quiz",    icon:"✏️", desc:"150 exam-style questions with code references", color:"#10b981" },

    { id:"tables",  label:"Reference Tables", icon:"📊", desc:"cd levels, ITM freq, pathway classes & more",  color:"#f43f5e" },

  ];



  function BackBar({ title }) {

    return (

      <div style={{ display:"flex", alignItems:"center", gap:14, marginBottom:24 }}>

        <button

          onClick={() => setScreen("home")}

          style={{

            display:"flex", alignItems:"center", gap:8,

            padding:"12px 20px", background:"#111827",

            border:"1px solid #1e2433", borderRadius:12,

            color:"#f1f5f9", fontSize:15, fontWeight:700, cursor:"pointer",

          }}

        >← Home</button>

        <div style={{ fontSize:22, fontWeight:800, color:"#f1f5f9" }}>{title}</div>

      </div>

    );

  }



  function LevelPicker() {

    return (

      <div style={{ display:"flex", gap:10, marginBottom:24, flexWrap:"wrap" }}>

        {[["both","All Levels","#8b5cf6"],["L1","Level 1 Only","#f97316"],["L2","Level 2 Only","#3b82f6"]].map(([v,l,c]) => (

          <button key={v} onClick={() => setLevel(v)} style={{

            padding:"12px 22px", borderRadius:12, flex:1, minWidth:110,

            border:"2px solid "+(level===v ? c : "#1e2433"),

            background:level===v ? c+"22" : "#111827",

            color:level===v ? c : "#6b7280",

            fontWeight:700, fontSize:15, cursor:"pointer",

          }}>{l}</button>

        ))}

      </div>

    );

  }



  const adStyle = `

    @media(max-width:768px){ .sidebar-ad{ display:none !important; } }

  `;



  return (

    <div style={{ minHeight:"100vh", background:"#0a0c10", fontFamily:"'Inter',sans-serif", color:"#e2e8f0" }}>

      <style>{CSS + adStyle}</style>



      {/* Interstitial ad overlay */}

      {showInterstitial && <InterstitialAd onClose={() => setShowInterstitial(false)} />}



      {/* ── HEADER ── */}

      <div style={{ background:"#0d1117", borderBottom:"2px solid #1e2433", position:"sticky", top:0, zIndex:100 }}>

        <div style={{ maxWidth:1100, margin:"0 auto", padding:"14px 20px", display:"flex", alignItems:"center", justifyContent:"space-between", gap:12, flexWrap:"wrap" }}>

          <div style={{ display:"flex", alignItems:"center", gap:12 }}>

            <div style={{ width:42, height:42, borderRadius:12, background:"linear-gradient(135deg,#f97316,#ef4444)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:22, boxShadow:"0 0 20px #f9731655", flexShrink:0 }}>🔥</div>

            <div>

              <div style={{ fontSize:19, fontWeight:800, lineHeight:1, letterSpacing:-.5 }}>

                <span style={{ color:"#f97316" }}>NICET</span>

                <span style={{ color:"#f1f5f9" }}> Fire Alarm Study</span>

              </div>

              <div style={{ fontSize:10, color:"#6b7280", fontFamily:"'JetBrains Mono',monospace", letterSpacing:2, marginTop:2 }}>

                LEVEL I & II · NFPA 72 2022 · FREE EXAM PREP

              </div>

            </div>

          </div>

          <div style={{ display:"flex", gap:10, alignItems:"center" }}>

            {!isPro && (

              <button

                onClick={() => alert("Pro upgrade coming soon! Remove ads + unlock bonus questions for $9.99 one-time.")}

                style={{

                  padding:"8px 16px", background:"linear-gradient(135deg,#f97316,#ef4444)",

                  border:"none", borderRadius:8, color:"#fff",

                  fontWeight:800, fontSize:12, cursor:"pointer",

                }}

              >⭐ Go Pro — Remove Ads</button>

            )}

            {screen !== "home" && (

              <button onClick={() => setScreen("home")} style={{ padding:"10px 18px", background:"#111827", border:"1px solid #1e2433", borderRadius:10, color:"#f97316", fontWeight:700, fontSize:14, cursor:"pointer" }}>

                ← Home

              </button>

            )}

          </div>

        </div>

      </div>



      {/* ── PAGE BODY with optional sidebar ── */}

      <div style={{ maxWidth:1100, margin:"0 auto", padding:"28px 20px", display:"flex", gap:24, alignItems:"flex-start" }}>



        {/* Main content */}

        <div style={{ flex:1, minWidth:0 }}>



          {/* Top banner ad on all screens except home */}

          {screen !== "home" && !isPro && <BannerAd />}



          {/* ════ HOME ════ */}

          {screen === "home" && (

            <div className="fade-up">

              <div style={{ textAlign:"center", marginBottom:36 }}>

                <div style={{ fontSize:12, color:"#f97316", fontFamily:"monospace", letterSpacing:3, marginBottom:10 }}>FIRE ALARM SYSTEMS CERTIFICATION</div>

                <h1 style={{ fontSize:"clamp(26px,5vw,46px)", fontWeight:800, margin:"0 0 10px", lineHeight:1.1 }}>

                  Pass Your NICET Exam<br />

                  <span style={{ background:"linear-gradient(135deg,#f97316,#ef4444)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>Level I & Level II</span>

                </h1>

                <p style={{ color:"#6b7280", fontSize:16, maxWidth:500, margin:"0 auto 8px" }}>

                  150 practice questions, flashcards, study guides, and reference tables — all based on NFPA 72 (2022) and the official NICET content outline.

                </p>

                <p style={{ color:"#374151", fontSize:13, maxWidth:500, margin:"0 auto" }}>

                  Free to use · Ads support free access for all fire alarm technicians

                </p>

              </div>



              {/* Exam cards */}

              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14, marginBottom:28 }}>

                {[

                  { lv:"Level I",  col:"#f97316", q:85,  min:110, exp:"6 months",  fee:"$230", badge:"Entry Level" },

                  { lv:"Level II", col:"#3b82f6", q:110, min:155, exp:"24 months", fee:"$310", badge:"Technician"  },

                ].map(info => (

                  <div key={info.lv} style={{ background:"#111827", border:"2px solid "+info.col+"44", borderRadius:16, padding:"20px" }}>

                    <div style={{ fontSize:12, color:info.col, fontFamily:"monospace", letterSpacing:1, marginBottom:6 }}>{info.badge.toUpperCase()}</div>

                    <div style={{ fontSize:20, fontWeight:800, color:"#f1f5f9", marginBottom:16 }}>{info.lv}</div>

                    <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8 }}>

                      {[["Questions",info.q],["Minutes",info.min],["Experience",info.exp],["Exam Fee",info.fee]].map(([k,v]) => (

                        <div key={k} style={{ background:"#0f1319", borderRadius:10, padding:"10px 12px" }}>

                          <div style={{ fontSize:10, color:"#6b7280", fontFamily:"monospace", marginBottom:3 }}>{k.toUpperCase()}</div>

                          <div style={{ fontSize:14, fontWeight:800, color:"#f1f5f9" }}>{v}</div>

                        </div>

                      ))}

                    </div>

                  </div>

                ))}

              </div>



              {/* Home banner ad */}

              {!isPro && <BannerAd />}



              {/* Big nav tiles */}

              <div style={{ fontSize:12, color:"#6b7280", fontFamily:"monospace", letterSpacing:2, marginBottom:14 }}>CHOOSE A STUDY SECTION</div>

              <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(240px,1fr))", gap:14, marginBottom:28 }}>

                {SECTIONS.map(sec => (

                  <button key={sec.id} onClick={() => setScreen(sec.id)} style={{

                    background:"#111827", border:"2px solid "+sec.color+"44",

                    borderRadius:18, padding:"26px 22px", cursor:"pointer", textAlign:"left",

                    transition:"all .15s", outline:"none",

                  }}

                  onMouseEnter={e => { e.currentTarget.style.borderColor=sec.color; e.currentTarget.style.transform="translateY(-2px)"; e.currentTarget.style.boxShadow="0 8px 28px "+sec.color+"33"; }}

                  onMouseLeave={e => { e.currentTarget.style.borderColor=sec.color+"44"; e.currentTarget.style.transform="none"; e.currentTarget.style.boxShadow="none"; }}

                  >

                    <div style={{ fontSize:38, marginBottom:14 }}>{sec.icon}</div>

                    <div style={{ fontSize:18, fontWeight:800, color:"#f1f5f9", marginBottom:6 }}>{sec.label}</div>

                    <div style={{ fontSize:13, color:"#6b7280", lineHeight:1.5 }}>{sec.desc}</div>

                    <div style={{ marginTop:16, display:"inline-block", padding:"6px 14px", background:sec.color+"22", border:"1px solid "+sec.color+"66", borderRadius:8, color:sec.color, fontSize:12, fontWeight:700, fontFamily:"monospace" }}>

                      OPEN →

                    </div>

                  </button>

                ))}

              </div>



              {/* References */}

              <div style={{ background:"#111827", border:"1px solid #1e2433", borderRadius:16, padding:"20px 22px" }}>

                <div style={{ fontSize:13, fontWeight:700, color:"#f97316", marginBottom:14 }}>📚 KEY REFERENCES ON THE EXAM</div>

                <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))", gap:10 }}>

                  {[

                    { ref:"NFPA 72 (2022)",  note:"Primary — all topics",     col:"#f97316" },

                    { ref:"NFPA 70 Art.760", note:"Fire alarm wiring",         col:"#3b82f6" },

                    { ref:"NFPA 101 (2021)", note:"Occupancy requirements",    col:"#8b5cf6" },

                    { ref:"NFPA 13 (2022)",  note:"Sprinkler interfaces",      col:"#10b981" },

                    { ref:"NFPA 25 (2020)",  note:"Water-based ITM",           col:"#10b981" },

                    { ref:"ASME A17.1",      note:"Elevator recall",           col:"#f43f5e" },

                  ].map(r => (

                    <div key={r.ref} style={{ background:"#0f1319", borderRadius:10, padding:"12px 14px", borderLeft:"3px solid "+r.col }}>

                      <div style={{ fontSize:13, fontWeight:700, color:"#f1f5f9", fontFamily:"monospace" }}>{r.ref}</div>

                      <div style={{ fontSize:12, color:"#6b7280", marginTop:3 }}>{r.note}</div>

                    </div>

                  ))}

                </div>

              </div>

            </div>

          )}



          {/* ════ EXAM OUTLINE ════ */}

          {screen === "outline" && (

            <div className="fade-up">

              <BackBar title="📋 Exam Content Outline" />

              <LevelPicker />

              <p style={{ color:"#6b7280", fontSize:14, marginBottom:24 }}>Official NICET task domains with exact exam weighting percentages. Updated March 25, 2024.</p>

              {(level==="both" ? [["L1",CONTENT_OUTLINE.L1],["L2",CONTENT_OUTLINE.L2]] : [[level,CONTENT_OUTLINE[level]]]).map(([lv,domains]) => (

                <div key={lv} style={{ marginBottom:32 }}>

                  <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:16 }}>

                    <div style={{ padding:"8px 18px", background:lv==="L1"?"#f9731622":"#3b82f622", border:"2px solid "+(lv==="L1"?"#f97316":"#3b82f6"), borderRadius:10, fontSize:15, fontWeight:800, color:lv==="L1"?"#f97316":"#60a5fa" }}>

                      {lv==="L1" ? "Level I" : "Level II"}

                    </div>

                    <div style={{ fontSize:14, color:"#6b7280" }}>{lv==="L1" ? "85 questions · 110 min · $230" : "110 questions · 155 min · $310"}</div>

                  </div>

                  <div style={{ display:"flex", flexDirection:"column", gap:14 }}>

                    {domains.map(domain => (

                      <div key={domain.domain} style={{ background:"#111827", border:"2px solid "+domain.color+"44", borderRadius:14, overflow:"hidden" }}>

                        <div style={{ background:domain.color+"18", borderBottom:"1px solid "+domain.color+"33", padding:"16px 20px", display:"flex", justifyContent:"space-between", alignItems:"center" }}>

                          <div style={{ fontSize:17, fontWeight:800, color:"#f1f5f9" }}>{domain.domain}</div>

                          <div style={{ padding:"6px 16px", background:domain.color+"33", border:"1px solid "+domain.color, borderRadius:20, color:domain.color, fontSize:14, fontWeight:800, fontFamily:"monospace" }}>{domain.pct}</div>

                        </div>

                        <div style={{ padding:"14px 20px", display:"flex", flexDirection:"column", gap:10 }}>

                          {domain.tasks.map(task => (

                            <div key={task.id} style={{ background:"#0f1319", borderRadius:10, padding:"14px 16px", display:"flex", gap:14 }}>

                              <span style={{ fontSize:13, fontFamily:"monospace", color:domain.color, flexShrink:0, fontWeight:700 }}>{task.id}</span>

                              <div>

                                <div style={{ fontSize:14, color:"#e2e8f0", lineHeight:1.55 }}>{task.desc}</div>

                                <div style={{ fontSize:11, color:"#6b7280", marginTop:6, fontFamily:"monospace" }}>{task.refs.join(" · ")}</div>

                              </div>

                            </div>

                          ))}

                        </div>

                      </div>

                    ))}

                  </div>

                </div>

              ))}

            </div>

          )}



          {/* ════ STUDY GUIDE ════ */}

          {screen === "study" && (

            <div className="fade-up">

              <BackBar title="📖 Study Guide" />

              <LevelPicker />

              <p style={{ color:"#6b7280", fontSize:14, marginBottom:20 }}>{filteredTopics.length} topic sections — tap any card to expand.</p>

              <div style={{ display:"flex", flexDirection:"column", gap:12 }}>

                {filteredTopics.map((topic, i) => (

                  <React.Fragment key={topic.id}>

                    <StudyCard topic={topic} />

                    {/* Banner ad after every 4th study card */}

                    {!isPro && (i+1) % 4 === 0 && <BannerAd />}

                  </React.Fragment>

                ))}

              </div>

            </div>

          )}



          {/* ════ FLASHCARDS ════ */}

          {screen === "flash" && (

            <div className="fade-up">

              <BackBar title="🃏 Flashcards" />

              <p style={{ color:"#6b7280", fontSize:14, marginBottom:20 }}>Pick a deck, tap the card to flip. Mark cards you know.</p>

              <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))", gap:12, marginBottom:28 }}>

                {FLASHCARD_SETS.map((deck, i) => (

                  <button key={deck.id} onClick={() => setFcDeck(i)} style={{

                    padding:"20px", borderRadius:14, cursor:"pointer", textAlign:"left",

                    background:fcDeck===i ? "#8b5cf622" : "#111827",

                    border:"2px solid "+(fcDeck===i ? "#8b5cf6" : "#1e2433"),

                    transition:"all .15s",

                  }}>

                    <div style={{ fontSize:28, marginBottom:10 }}>🃏</div>

                    <div style={{ fontSize:16, fontWeight:800, color:"#f1f5f9", marginBottom:4 }}>{deck.title}</div>

                    <div style={{ fontSize:13, color:"#6b7280" }}>{deck.cards.length} cards</div>

                    {fcDeck===i && <div style={{ marginTop:10, fontSize:12, color:"#8b5cf6", fontFamily:"monospace" }}>● ACTIVE</div>}

                  </button>

                ))}

              </div>

              <div style={{ maxWidth:620, margin:"0 auto" }}>

                <FlashcardDeck deck={FLASHCARD_SETS[fcDeck]} />

                {/* Ad below flashcard deck */}

                {!isPro && <div style={{ marginTop:24 }}><BannerAd /></div>}

              </div>

            </div>

          )}



          {/* ════ PRACTICE QUIZ ════ */}

          {screen === "quiz" && (

            <div className="fade-up">

              <BackBar title="✏️ Practice Quiz" />

              <LevelPicker />

              <p style={{ color:"#6b7280", fontSize:14, marginBottom:20 }}>

                {filteredQuestions.length} questions · Every answer includes the exact NFPA 72 section or code reference.

              </p>

              <PracticeQuizWithAds

                questions={filteredQuestions}

                isPro={isPro}

                onQuestionAnswered={onQuestionAnswered}

              />

            </div>

          )}



          {/* ════ REFERENCE TABLES ════ */}

          {screen === "tables" && (

            <div className="fade-up">

              <BackBar title="📊 Reference Tables" />

              <p style={{ color:"#6b7280", fontSize:14, marginBottom:20 }}>Critical NFPA 72 values. Tap any table to expand.</p>

              <div style={{ display:"flex", flexDirection:"column", gap:12 }}>

                {REFERENCE_TABLES.map((t, i) => (

                  <React.Fragment key={i}>

                    <RefTable table={t} />

                    {!isPro && (i+1) % 3 === 0 && <BannerAd />}

                  </React.Fragment>

                ))}

              </div>

            </div>

          )}



        </div>



        {/* ── SIDEBAR AD (desktop only, hidden on mobile via CSS) ── */}

        {screen !== "home" && !isPro && <SidebarAd />}

      </div>



      {/* ── FOOTER ── */}

      <div style={{ borderTop:"1px solid #1e2433", padding:"20px", textAlign:"center", fontSize:11, color:"#374151", fontFamily:"monospace", lineHeight:2 }}>

        NICET Fire Alarm Study · Based on NICET Official Content Outlines (2024) · NFPA 72 (2022 Edition)<br />

        Not affiliated with or endorsed by NICET or NFPA. For exam preparation only — verify at <a href="https://www.nicet.org" target="_blank" rel="noopener noreferrer" style={{ color:"#f97316" }}>nicet.org</a><br />

        <span style={{ color:"#1e2433" }}>·</span> <a href="mailto:contact@yourdomain.com" style={{ color:"#6b7280" }}>Contact</a>

        &nbsp;·&nbsp;<a href="#" style={{ color:"#6b7280" }}>Privacy Policy</a>

      </div>

    </div>

  );

}



// ─────────────────────────────────────────────────────────────────────────────

// QUIZ WITH AD INJECTION — replaces plain PracticeQuiz for the website

// Shows a banner ad after every 10 questions in the list

// ─────────────────────────────────────────────────────────────────────────────

function PracticeQuizWithAds({ questions, isPro, onQuestionAnswered }) {

  const [answers, setAnswers] = React.useState({});

  const [revealed, setRevealed] = React.useState({});

  const [filter, setFilter] = React.useState("all");



  const filtered = React.useMemo(() => {

    if (filter === "all") return questions;

    if (filter === "L1") return questions.filter(q => q.level === "L1" || q.level === "both");

    if (filter === "L2") return questions.filter(q => q.level === "L2" || q.level === "both");

    return questions.filter(q => q.difficulty === filter);

  }, [filter, questions]);



  const score = Object.keys(revealed).filter(id => answers[id] === questions.find(q => q.id === id)?.answer).length;

  const attempted = Object.keys(revealed).length;



  return (

    <div>

      {/* Filter bar */}

      <div style={{ display:"flex", gap:8, marginBottom:20, flexWrap:"wrap", alignItems:"center" }}>

        <span style={{ fontSize:12, color:"#6b7280", fontFamily:"monospace" }}>FILTER:</span>

        {["all","L1","L2","Basic","Intermediate","Advanced"].map(f => (

          <button key={f} onClick={() => setFilter(f)} style={{

            padding:"8px 14px", borderRadius:8, border:"1px solid "+(filter===f ? "#f97316" : "#1e2433"),

            background:filter===f ? "#f9731622" : "transparent",

            color:filter===f ? "#f97316" : "#6b7280",

            fontSize:13, cursor:"pointer", fontFamily:"monospace", fontWeight:700,

          }}>{f}</button>

        ))}

        {attempted > 0 && (

          <span style={{ marginLeft:"auto", fontSize:14, color:"#6b7280", fontFamily:"monospace", fontWeight:700 }}>

            Score: <span style={{ color:score/attempted>=0.7 ? "#4ade80" : "#f87171" }}>{score}/{attempted}</span>

          </span>

        )}

      </div>



      <div style={{ display:"flex", flexDirection:"column", gap:16 }}>

        {filtered.map((q, qi) => {

          const chosen = answers[q.id];

          const isRevealed = revealed[q.id];

          const isCorrect = chosen === q.answer;

          return (

            <React.Fragment key={q.id}>

              {/* Banner ad every 10 questions */}

              {!isPro && qi > 0 && qi % 10 === 0 && <BannerAd />}



              <div className="fade-up" style={{

                background:"#111827",

                border:"1px solid "+(isRevealed ? (isCorrect?"#16a34a":"#dc2626") : "#1e2433"),

                borderRadius:12, padding:"20px",

                animationDelay:(qi*0.03)+"s",

              }}>

                {/* Question meta tags */}

                <div style={{ display:"flex", gap:8, marginBottom:14, flexWrap:"wrap" }}>

                  <span className="tag" style={{ background:"#f9731622", color:"#f97316" }}>Q{qi+1}</span>

                  <span className="tag" style={{ background:"#1e2433", color:"#94a3b8" }}>{q.domain}</span>

                  <span className="tag" style={{

                    background:q.difficulty==="Basic"?"#16a34a22":q.difficulty==="Intermediate"?"#f9731622":"#dc262622",

                    color:q.difficulty==="Basic"?"#4ade80":q.difficulty==="Intermediate"?"#f97316":"#f87171",

                  }}>{q.difficulty}</span>

                  <span className="tag" style={{ background:"#1e2433", color:"#6b7280" }}>{q.level}</span>

                </div>



                {/* Question text */}

                <div style={{ fontSize:15, color:"#f1f5f9", fontWeight:600, marginBottom:16, lineHeight:1.6 }}>{q.q}</div>



                {/* Answer options */}

                <div style={{ display:"flex", flexDirection:"column", gap:8, marginBottom:14 }}>

                  {q.options.map((opt, oi) => {

                    let bg="#0f1319", border="#1e2433", color="#94a3b8";

                    if (isRevealed) {

                      if (oi===q.answer) { bg="#16a34a22"; border="#16a34a"; color="#4ade80"; }

                      else if (oi===chosen && chosen!==q.answer) { bg="#dc262622"; border="#dc2626"; color="#f87171"; }

                    } else if (oi===chosen) { bg="#f9731622"; border="#f97316"; color="#f97316"; }

                    return (

                      <button key={oi} onClick={() => !isRevealed && setAnswers(a => ({...a,[q.id]:oi}))} style={{

                        padding:"12px 16px", background:bg, border:"1px solid "+border,

                        borderRadius:10, color, fontSize:14, cursor:isRevealed?"default":"pointer",

                        textAlign:"left", fontFamily:"inherit", lineHeight:1.5, transition:"all .1s",

                      }}>

                        <span style={{ fontFamily:"monospace", marginRight:10, color:"#6b7280", fontWeight:700 }}>

                          {String.fromCharCode(65+oi)}.

                        </span>

                        {opt}

                      </button>

                    );

                  })}

                </div>



                {/* Check / Explanation */}

                {!isRevealed ? (

                  <button

                    onClick={() => {

                      if (chosen !== undefined) {

                        setRevealed(r => ({...r,[q.id]:true}));

                        onQuestionAnswered();

                      }

                    }}

                    disabled={chosen===undefined}

                    style={{

                      padding:"10px 22px",

                      background:chosen!==undefined ? "#f97316" : "#1e2433",

                      border:"none", borderRadius:10,

                      color:chosen!==undefined ? "#000" : "#6b7280",

                      fontSize:14, cursor:chosen!==undefined?"pointer":"not-allowed",

                      fontFamily:"monospace", fontWeight:800,

                    }}

                  >Check Answer</button>

                ) : (

                  <div style={{ background:"#0f1319", borderRadius:10, padding:"14px 16px", borderLeft:"3px solid #f97316" }}>

                    {/* Code reference badge */}

                    <div style={{ fontSize:11, color:"#f97316", fontFamily:"monospace", fontWeight:700, marginBottom:8 }}>

                      📖 CODE REFERENCE: {q.ref}

                    </div>

                    <div style={{ fontSize:13, color:"#94a3b8", lineHeight:1.7 }}>{q.explanation}</div>

                  </div>

                )}

              </div>

            </React.Fragment>

          );

        })}

      </div>

    </div>

  );

}
