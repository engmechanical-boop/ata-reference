<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0" />
  <title>ATA Chapter Reference</title>
  <meta name="description" content="ATA 100 / iSpec 2200 Quick Reference for Aircraft Maintenance" />
  <meta name="theme-color" content="#0d1117" />
  <meta name="mobile-web-app-capable" content="yes" />
  <meta name="apple-mobile-web-app-capable" content="yes" />
  <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
  <meta name="apple-mobile-web-app-title" content="ATA Ref" />
  <link rel="manifest" href="manifest.json" />
  <!-- Apple touch icon inline fallback -->
  <link rel="apple-touch-icon" href="icon-192.png" />
  <style>
    *{box-sizing:border-box;margin:0;padding:0;}
    body{background:#0d1117;color:#e6edf3;font-family:'Segoe UI',sans-serif;min-height:100vh;}
    #app{max-width:680px;margin:0 auto;}
    /* Header */
    .hdr{background:linear-gradient(135deg,#161b22,#1c2230);border-bottom:1px solid #30363d;padding:12px 14px;position:sticky;top:0;z-index:100;}
    .hdr-top{display:flex;align-items:center;gap:10px;margin-bottom:10px;}
    .hdr-title{font-size:16px;font-weight:700;color:#58a6ff;}
    .hdr-sub{font-size:10px;color:#8b949e;}
    .mode-btns{display:flex;gap:6px;margin-bottom:10px;}
    .mode-btn{padding:5px 14px;border-radius:6px;border:none;cursor:pointer;font-size:12px;font-weight:600;transition:all .2s;}
    .mode-btn.active{background:#58a6ff;color:#0d1117;}
    .mode-btn.inactive{background:#21262d;color:#8b949e;}
    .search-wrap{position:relative;}
    .search-icon{position:absolute;left:9px;top:50%;transform:translateY(-50%);color:#8b949e;font-size:13px;}
    .search-input{width:100%;padding:8px 10px 8px 28px;background:#21262d;border:1px solid #30363d;border-radius:8px;color:#e6edf3;font-size:13px;outline:none;}
    /* Tabs */
    .tabs{display:flex;background:#161b22;border-bottom:1px solid #30363d;}
    .tab{flex:1;padding:9px;border:none;cursor:pointer;font-size:12px;font-weight:600;background:transparent;transition:all .2s;}
    .tab.active{color:#58a6ff;border-bottom:2px solid #58a6ff;}
    .tab.inactive{color:#8b949e;border-bottom:2px solid transparent;}
    /* Content */
    .content{padding:10px;}
    /* Category */
    .cat-hdr{display:flex;align-items:center;justify-content:space-between;padding:9px 12px;border-radius:8px;cursor:pointer;background:#161b22;margin-bottom:4px;}
    .cat-left{display:flex;align-items:center;gap:8px;}
    .cat-title{font-weight:700;font-size:13px;}
    .badge{font-size:11px;color:#8b949e;background:#21262d;padding:2px 7px;border-radius:10px;}
    .cat-arrow{color:#8b949e;font-size:13px;}
    .chapters{padding-left:5px;}
    /* Chapter */
    .ch-card{background:#161b22;border:1px solid #21262d;border-radius:8px;margin-bottom:5px;overflow:hidden;}
    .ch-row{display:flex;align-items:center;padding:8px 10px;gap:8px;}
    .ch-num{min-width:50px;height:26px;border-radius:6px;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;}
    .ch-info{flex:1;cursor:pointer;}
    .ch-name{font-size:13px;font-weight:700;color:#e6edf3;}
    .ch-hint{font-size:11px;color:#8b949e;margin-top:1px;}
    .bm-btn{background:none;border:none;cursor:pointer;font-size:16px;padding:4px;}
    .toggle-btn{background:none;border:none;cursor:pointer;font-size:11px;color:#8b949e;padding:4px;}
    .unassigned{opacity:.4;}
    /* Sections */
    .sections-wrap{border-top:1px solid #21262d;padding:6px 10px 8px;}
    .sec-row{display:flex;align-items:center;gap:7px;padding:6px 8px;background:#0d1117;border-radius:6px;cursor:pointer;margin-bottom:3px;}
    .sec-num{min-width:32px;height:20px;border-radius:4px;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;}
    .sec-title{flex:1;font-size:12px;font-weight:600;color:#c9d1d9;}
    .sec-meta{font-size:10px;color:#8b949e;}
    /* Subjects */
    .subjects-wrap{padding-left:14px;padding-top:3px;}
    .subj-row{display:flex;align-items:center;gap:7px;padding:4px 8px;background:#161b22;border-radius:5px;margin-bottom:2px;font-size:12px;color:#8b949e;}
    .subj-dot{font-size:9px;}
    /* Empty */
    .empty{text-align:center;padding:40px;color:#8b949e;}
    .empty-icon{font-size:32px;margin-bottom:8px;}
    /* Footer */
    .footer{text-align:center;padding:14px;color:#484f58;font-size:11px;border-top:1px solid #21262d;margin-top:16px;}
    /* Install banner */
    #install-banner{display:none;position:fixed;bottom:0;left:0;right:0;background:#1c2230;border-top:1px solid #58a6ff44;padding:12px 16px;z-index:200;flex-direction:column;gap:8px;}
    #install-banner p{font-size:12px;color:#c9d1d9;}
    #install-banner .ib-btns{display:flex;gap:8px;}
    #install-banner .ib-install{background:#58a6ff;color:#0d1117;border:none;border-radius:6px;padding:7px 16px;font-size:13px;font-weight:700;cursor:pointer;}
    #install-banner .ib-dismiss{background:#21262d;color:#8b949e;border:none;border-radius:6px;padding:7px 12px;font-size:13px;cursor:pointer;}
  </style>
</head>
<body>
<div id="app">
  <div class="hdr">
    <div class="hdr-top">
      <span style="font-size:24px">✈️</span>
      <div>
        <div class="hdr-title">ATA Chapter Reference</div>
        <div class="hdr-sub">Chapter · Section · Subject • NAC Maintenance</div>
      </div>
    </div>
    <div class="mode-btns">
      <button class="mode-btn active" id="btn-ata100" onclick="setMode('ATA100')">ATA 100</button>
      <button class="mode-btn inactive" id="btn-ispec" onclick="setMode('iSpec2200')">iSpec 2200</button>
    </div>
    <div class="search-wrap">
      <span class="search-icon">🔍</span>
      <input class="search-input" id="search" placeholder="Search chapter, section, or subject…" oninput="render()" />
    </div>
  </div>

  <div class="tabs">
    <button class="tab active" id="tab-browse" onclick="setTab('browse')">📖 Browse</button>
    <button class="tab inactive" id="tab-bm" onclick="setTab('bookmarks')">⭐ Bookmarks (<span id="bm-count">0</span>)</button>
  </div>

  <div class="content" id="content"></div>
  <div class="footer">ATA 100 / iSpec 2200 • Nepal Airlines Corporation • Offline Ready ✅</div>
</div>

<!-- Install Banner -->
<div id="install-banner">
  <p>📲 Install ATA Reference on your home screen for offline access!</p>
  <div class="ib-btns">
    <button class="ib-install" id="ib-install-btn">Install App</button>
    <button class="ib-dismiss" onclick="dismissInstall()">Not now</button>
  </div>
</div>

<script>
// ─── DATA ────────────────────────────────────────────────────────────────────
const ATA_DATA = {
  "AIRCRAFT GENERAL": { color:"#2ecc71", icon:"✈️", chapters:[
    {num:"00",title:"General",sections:[{sec:"00",title:"General",subjects:["Introduction","Aircraft General Information"]}]},
    {num:"01",title:"Maintenance Policy",sections:[{sec:"00",title:"General",subjects:["General"]},{sec:"10",title:"Scheduled Maintenance",subjects:["Scheduled Maintenance Policy"]},{sec:"20",title:"Unscheduled Maintenance",subjects:["Unscheduled Maintenance Policy"]}]},
    {num:"02",title:"Operations",sections:[{sec:"00",title:"General",subjects:["General"]},{sec:"10",title:"Flight Operations",subjects:["Flight Operations"]}]},
    {num:"03",title:"Support",sections:[{sec:"00",title:"General",subjects:["General"]},{sec:"10",title:"Ground Support",subjects:["Ground Support Equipment"]}]},
    {num:"04",title:"Airworthiness Limitations",sections:[{sec:"00",title:"General",subjects:["General"]},{sec:"10",title:"Airworthiness Limitation Items (ALI)",subjects:["Structural ALI","System ALI"]},{sec:"20",title:"Certification Maintenance Requirements (CMR)",subjects:["Propulsion CMR","System CMR"]}]},
    {num:"05",title:"Time Limits / Maintenance Checks",sections:[{sec:"00",title:"General",subjects:["General"]},{sec:"10",title:"Scheduled Maintenance Checks",subjects:["A Check","B Check","C Check","D Check"]},{sec:"20",title:"Unscheduled Maintenance Checks",subjects:["Special Inspections","Hard Landing"]},{sec:"50",title:"Out-of-Phase Maintenance Checks",subjects:["Lightning Strike","Overweight Landing"]}]},
    {num:"06",title:"Dimensions and Areas",sections:[{sec:"00",title:"General",subjects:["General"]},{sec:"10",title:"Aircraft Dimensions",subjects:["Overall Dimensions","Ground Clearances"]},{sec:"20",title:"Zoning",subjects:["Zone Definitions","Zone Numbers"]},{sec:"30",title:"Station Numbering",subjects:["Fuselage Stations","Wing Stations","Waterlines","Buttock Lines"]}]},
    {num:"07",title:"Lifting and Shoring",sections:[{sec:"00",title:"General",subjects:["General"]},{sec:"10",title:"Jacking",subjects:["Jacking Procedures","Jack Points"]},{sec:"20",title:"Shoring",subjects:["Shoring Procedures"]}]},
    {num:"08",title:"Leveling and Weighing",sections:[{sec:"00",title:"General",subjects:["General"]},{sec:"10",title:"Leveling",subjects:["Leveling Procedures"]},{sec:"20",title:"Weighing",subjects:["Weighing Procedures","Center of Gravity"]}]},
    {num:"09",title:"Towing and Taxiing",sections:[{sec:"00",title:"General",subjects:["General"]},{sec:"10",title:"Towing",subjects:["Towing Procedures","Tow Bar Attachment"]},{sec:"20",title:"Taxiing",subjects:["Taxiing Procedures"]}]},
    {num:"10",title:"Parking, Mooring, Storage and Return to Service",sections:[{sec:"00",title:"General",subjects:["General"]},{sec:"10",title:"Parking/Storage",subjects:["Short Term Parking","Long Term Storage"]},{sec:"20",title:"Mooring",subjects:["Mooring Procedures","Mooring Equipment"]},{sec:"30",title:"Return to Service",subjects:["De-preservation","Inspection Requirements"]}]},
    {num:"11",title:"Placards and Markings",sections:[{sec:"00",title:"General",subjects:["General"]},{sec:"10",title:"Exterior Color Schemes and Markings",subjects:["Fuselage Markings","Wing Markings","Registration Markings"]},{sec:"20",title:"Exterior Placards",subjects:["Service Point Placards","Warning Placards"]},{sec:"30",title:"Interior Placards",subjects:["Safety Placards","Operating Instruction Placards"]}]},
    {num:"12",title:"Servicing",sections:[{sec:"00",title:"General",subjects:["General"]},{sec:"10",title:"Replenishing",subjects:["Fuel Replenishing","Oil Replenishing","Fluid Replenishing"]},{sec:"20",title:"Scheduled Servicing",subjects:["Lubrication","Filter Replacement"]},{sec:"30",title:"Unscheduled Servicing",subjects:["On-Condition Servicing"]}]},
    {num:"13",title:"Hardware and General Tools",sections:[{sec:"00",title:"General",subjects:["General"]},{sec:"10",title:"Standard Hardware",subjects:["Bolts","Nuts","Washers","Rivets"]},{sec:"20",title:"Special Tools",subjects:["Special Tool List","Tool Calibration"]}]},
    {num:"14",title:"Unassigned",sections:[{sec:"00",title:"Reserved",subjects:["Reserved"]}]},
    {num:"15",title:"Aircrew Information",sections:[{sec:"00",title:"General",subjects:["General"]},{sec:"10",title:"Normal Procedures",subjects:["Normal Checklists"]},{sec:"20",title:"Emergency Procedures",subjects:["Emergency Checklists"]}]},
    {num:"16",title:"Change of Role",sections:[{sec:"00",title:"General",subjects:["General"]},{sec:"10",title:"Role Configuration",subjects:["Passenger to Cargo","Cargo to Passenger"]}]},
    {num:"17",title:"Unassigned",sections:[{sec:"00",title:"Reserved",subjects:["Reserved"]}]},
    {num:"18",title:"Vibration and Noise Analysis",sections:[{sec:"00",title:"General",subjects:["General"]},{sec:"10",title:"Vibration Analysis",subjects:["Vibration Survey","Vibration Limits"]},{sec:"20",title:"Noise Analysis",subjects:["Noise Measurement","Noise Limits"]},{sec:"30",title:"Balancing",subjects:["Propeller Balancing","Fan Balancing"]}]},
    {num:"19",title:"Unassigned",sections:[{sec:"00",title:"Reserved",subjects:["Reserved"]}]},
  ]},
  "AIRFRAME SYSTEMS": { color:"#3498db", icon:"⚙️", chapters:[
    {num:"20",title:"Standard Practices – Airframe",sections:[{sec:"00",title:"General",subjects:["General"]},{sec:"10",title:"Fasteners",subjects:["Bolt Torque Values","Rivet Installation"]},{sec:"20",title:"Electrical Bonding",subjects:["Bonding Procedures","Bonding Resistance Values"]},{sec:"30",title:"Sealing",subjects:["Sealant Types","Application Procedures"]},{sec:"40",title:"Control Cable Rigging",subjects:["Cable Tension","Rigging Procedures"]},{sec:"50",title:"Pipe/Tube Fitting",subjects:["Tube Fitting Installation","Torque Values"]}]},
    {num:"21",title:"Air Conditioning",sections:[{sec:"00",title:"General",subjects:["General","System Description"]},{sec:"10",title:"Compression",subjects:["Compressor Unit","Compressor Turbine","Moisture Separator"]},{sec:"20",title:"Distribution",subjects:["Cabin Air Distribution","Cockpit Air Distribution","Cargo Compartment Air Distribution"]},{sec:"30",title:"Pressurization Control",subjects:["Pressurization Controller","Safety / Pressure Relief Valve","Outflow Valve"]},{sec:"40",title:"Heating",subjects:["Heater Unit","Heat Exchanger"]},{sec:"50",title:"Cooling",subjects:["Cooling Turbine","Heat Exchanger","Ram Air Inlet"]},{sec:"60",title:"Temperature Control",subjects:["Temperature Controller","Mixing Valve","Trim Air Valve"]},{sec:"70",title:"Moisture / Air Contaminant Control",subjects:["Water Extractor","Ozone Converter","Air Filter"]}]},
    {num:"22",title:"Auto Flight",sections:[{sec:"00",title:"General",subjects:["General","System Description"]},{sec:"10",title:"Autopilot",subjects:["Autopilot Computer","Servo Actuators","Mode Control Panel"]},{sec:"20",title:"Speed-Attitude Correction",subjects:["Flight Director","Speed Control"]},{sec:"30",title:"Auto Throttle",subjects:["Auto Throttle Computer","Throttle Actuator"]},{sec:"40",title:"System Monitor",subjects:["Warning System","Fault Detection"]},{sec:"50",title:"Aerodynamic Load Alleviating",subjects:["Load Alleviation System","Gust Load Control"]}]},
    {num:"23",title:"Communication",sections:[{sec:"00",title:"General",subjects:["General"]},{sec:"10",title:"HF Communication",subjects:["HF Transceiver","HF Antenna"]},{sec:"20",title:"VHF Communication",subjects:["VHF Transceiver","VHF Antenna"]},{sec:"30",title:"Passenger Address and Entertainment",subjects:["PA Amplifier","PA Speakers","Entertainment System"]},{sec:"40",title:"Interphone",subjects:["Cabin Interphone","Service Interphone"]},{sec:"50",title:"Audio Integrating",subjects:["Audio Management Unit","Audio Control Panel"]},{sec:"60",title:"Static Discharging",subjects:["Static Wicks","Discharge Points"]},{sec:"70",title:"Audio and Video Monitoring",subjects:["CVR","Video System"]},{sec:"80",title:"Integrated Automatic Tuning",subjects:["Radio Management Unit"]}]},
    {num:"24",title:"Electrical Power",sections:[{sec:"00",title:"General",subjects:["General"]},{sec:"10",title:"Generator Drive",subjects:["Integrated Drive Generator","Constant Speed Drive"]},{sec:"20",title:"AC Generation",subjects:["Main AC Generator","APU Generator","Static Inverter"]},{sec:"30",title:"DC Generation",subjects:["Transformer Rectifier Unit","Battery"]},{sec:"40",title:"External Power",subjects:["External Power Receptacle","Ground Power Control"]},{sec:"50",title:"AC Electrical Load Distribution",subjects:["Main AC Bus","Essential AC Bus"]},{sec:"60",title:"DC Electrical Load Distribution",subjects:["Main DC Bus","Essential DC Bus","Battery Bus"]}]},
    {num:"25",title:"Equipment / Furnishings",sections:[{sec:"00",title:"General",subjects:["General"]},{sec:"10",title:"Flight Compartment",subjects:["Crew Seats","Instrument Panels","Pedestal"]},{sec:"20",title:"Passenger Compartment",subjects:["Passenger Seats","Overhead Bins","PSU"]},{sec:"30",title:"Buffet / Galley",subjects:["Galley Structure","Galley Inserts","Water System"]},{sec:"40",title:"Lavatories",subjects:["Lavatory Structure","Lavatory Equipment"]},{sec:"50",title:"Additional Equipment",subjects:["Cargo Handling Equipment","Ground Equipment Stowage"]},{sec:"60",title:"Emergency Equipment",subjects:["Life Vests","Life Rafts","Escape Slides","Fire Extinguishers","Oxygen Masks"]}]},
    {num:"26",title:"Fire Protection",sections:[{sec:"00",title:"General",subjects:["General"]},{sec:"10",title:"Detection",subjects:["Smoke Detector","Heat Detector","Flame Detector","Fire Detection Loop"]},{sec:"20",title:"Extinguishing",subjects:["Extinguisher Bottles","Distribution Tubes","Squib"]},{sec:"30",title:"Explosion Suppression",subjects:["Halon System","Inerting System"]}]},
    {num:"27",title:"Flight Controls",sections:[{sec:"00",title:"General",subjects:["General"]},{sec:"10",title:"Aileron",subjects:["Aileron Surface","Aileron Control","Aileron Tab"]},{sec:"20",title:"Rudder",subjects:["Rudder Surface","Rudder Control","Rudder Trim Tab"]},{sec:"30",title:"Elevator",subjects:["Elevator Surface","Elevator Control","Elevator Tab"]},{sec:"40",title:"Horizontal Stabilizer",subjects:["Stabilizer Structure","Trim Actuator","Trim Indication"]},{sec:"50",title:"Flaps",subjects:["Trailing Edge Flaps","Leading Edge Slats","Flap Drive System"]},{sec:"60",title:"Spoiler / Speed Brakes",subjects:["Spoiler Panels","Speed Brake Control","Spoiler Actuators"]},{sec:"70",title:"Gust Lock and Damper",subjects:["Gust Lock System","Yaw Damper"]},{sec:"80",title:"Lift Augmenting",subjects:["Krueger Flaps","Droop Nose"]}]},
    {num:"28",title:"Fuel",sections:[{sec:"00",title:"General",subjects:["General"]},{sec:"10",title:"Storage",subjects:["Fuel Tanks","Tank Venting","Surge Tanks"]},{sec:"20",title:"Distribution",subjects:["Fuel Pumps","Crossfeed Valves","Fuel Manifold"]},{sec:"30",title:"Dump",subjects:["Dump Valves","Dump Manifold","Dump Nozzles"]},{sec:"40",title:"Indicating",subjects:["Fuel Quantity System","Fuel Flow Indication","Fuel Temperature Indication"]}]},
    {num:"29",title:"Hydraulic Power",sections:[{sec:"00",title:"General",subjects:["General"]},{sec:"10",title:"Main System",subjects:["Hydraulic Pump","Reservoir","Filter","Pressure Relief Valve","System 1","System 2","System 3"]},{sec:"20",title:"Auxiliary System",subjects:["Electric Pump","RAT","Accumulator"]},{sec:"30",title:"Indicating",subjects:["Pressure Indication","Quantity Indication","Temperature Indication"]}]},
    {num:"30",title:"Ice and Rain Protection",sections:[{sec:"00",title:"General",subjects:["General"]},{sec:"10",title:"Airfoil",subjects:["Wing Anti-ice","Tail Anti-ice"]},{sec:"20",title:"Air Intakes",subjects:["Engine Inlet Anti-ice","Lip Anti-ice"]},{sec:"30",title:"Pitot / Static",subjects:["Pitot Heater","Static Port Heater","AOA Heater"]},{sec:"40",title:"Windows / Windshields",subjects:["Windshield Heat","Windshield Wiper"]},{sec:"50",title:"Antennas / Radomes",subjects:["Radome Anti-ice","Antenna Heaters"]},{sec:"60",title:"Propellers / Rotors",subjects:["Blade De-ice","Spinner Anti-ice"]},{sec:"70",title:"Water Lines",subjects:["Water Line Heaters"]},{sec:"80",title:"Detection",subjects:["Ice Detector","Rain Sensor"]}]},
    {num:"31",title:"Indicating / Recording Systems",sections:[{sec:"00",title:"General",subjects:["General"]},{sec:"10",title:"Instrument / Recording Panels",subjects:["Main Instrument Panel","Overhead Panel","Pedestal Panel"]},{sec:"20",title:"Independent Instruments",subjects:["Standby Instruments","Backup Instruments"]},{sec:"30",title:"Recorders",subjects:["Flight Data Recorder (FDR)","Cockpit Voice Recorder (CVR)"]},{sec:"40",title:"Central Computers",subjects:["ACARS","Flight Management System"]},{sec:"50",title:"Central Warning Systems",subjects:["Master Caution","Master Warning","ECAM/EICAS"]},{sec:"60",title:"Central Display Systems",subjects:["PFD","ND","EICAS/ECAM Display"]}]},
    {num:"32",title:"Landing Gear",sections:[{sec:"00",title:"General",subjects:["General"]},{sec:"10",title:"Main Gear and Doors",subjects:["Main Gear Structure","Main Gear Door","Drag Brace","Side Brace"]},{sec:"20",title:"Nose Gear and Doors",subjects:["Nose Gear Structure","Nose Gear Door","Torque Links"]},{sec:"30",title:"Extension and Retraction",subjects:["Hydraulic Actuators","Uplocks","Downlocks","Emergency Extension"]},{sec:"40",title:"Wheels and Brakes",subjects:["Main Wheels","Nose Wheels","Brake Assembly","Antiskid System","Autobrake"]},{sec:"50",title:"Steering",subjects:["Nose Wheel Steering","Tiller","Steering Actuator"]},{sec:"60",title:"Position and Warning",subjects:["Gear Position Indication","Unsafe Warning","TAWS/GPWS"]},{sec:"70",title:"Supplementary Gear",subjects:["Tail Skid","Outrigger Gear"]}]},
    {num:"33",title:"Lights",sections:[{sec:"00",title:"General",subjects:["General"]},{sec:"10",title:"Flight Compartment",subjects:["Instrument Lighting","Flood Lighting","Dome Light"]},{sec:"20",title:"Passenger Compartment",subjects:["Cabin Lighting","Reading Lights","Seat Belt Sign","No Smoking Sign"]},{sec:"30",title:"Cargo and Service Compartments",subjects:["Cargo Compartment Lights","Service Compartment Lights"]},{sec:"40",title:"Exterior Lighting",subjects:["Navigation Lights","Strobe Lights","Landing Lights","Taxi Lights","Logo Lights"]},{sec:"50",title:"Emergency Lighting",subjects:["Emergency Exit Lights","Floor Proximity Lighting","Emergency Light Power"]}]},
    {num:"34",title:"Navigation",sections:[{sec:"00",title:"General",subjects:["General"]},{sec:"10",title:"Flight Environment Data",subjects:["Air Data Computer","Pitot-Static System","Total Air Temperature"]},{sec:"20",title:"Attitude and Direction",subjects:["IRS/IRU","Gyros","Magnetometer"]},{sec:"30",title:"Landing and Taxiing Aids",subjects:["ILS","MLS","Radio Altimeter","Runway Awareness"]},{sec:"40",title:"Independent Position Determining",subjects:["GPS","VOR","DME","ADF"]},{sec:"50",title:"Dependent Position Determining",subjects:["ATC Transponder","ADS-B Out"]},{sec:"60",title:"Flight Management Computing",subjects:["FMC/FMS","CDU","Performance Computation"]}]},
    {num:"35",title:"Oxygen",sections:[{sec:"00",title:"General",subjects:["General"]},{sec:"10",title:"Crew Oxygen",subjects:["Crew Oxygen Masks","Crew Oxygen Cylinder","Regulator"]},{sec:"20",title:"Passenger Oxygen",subjects:["Passenger Oxygen Masks","Chemical Oxygen Generator","PSU Oxygen"]},{sec:"30",title:"Portable Oxygen",subjects:["Portable Oxygen Bottles","First Aid Oxygen"]}]},
    {num:"36",title:"Pneumatic",sections:[{sec:"00",title:"General",subjects:["General"]},{sec:"10",title:"Distribution",subjects:["Bleed Air Manifold","Bleed Valves","Pneumatic Ducting"]},{sec:"20",title:"Indicating",subjects:["Duct Pressure Indication","Duct Temperature Indication","Duct Leak Detection"]}]},
    {num:"37",title:"Vacuum",sections:[{sec:"00",title:"General",subjects:["General"]},{sec:"10",title:"Distribution",subjects:["Vacuum Pump","Vacuum Lines"]},{sec:"20",title:"Indicating",subjects:["Vacuum Gauges","Vacuum Warning"]}]},
    {num:"38",title:"Water / Waste",sections:[{sec:"00",title:"General",subjects:["General"]},{sec:"10",title:"Potable Water",subjects:["Water Tank","Water Pump","Filler Valve","Distribution Lines"]},{sec:"20",title:"Wash Water",subjects:["Lavatory Water","Galley Water","Water Heater"]},{sec:"30",title:"Waste Disposal",subjects:["Lavatory Waste Tank","Drain Valves","Service Panel"]},{sec:"40",title:"Air Supply",subjects:["Water System Pressurization","Air Charging Valve"]}]},
    {num:"39",title:"Electrical – Electronic Panels",sections:[{sec:"00",title:"General",subjects:["General"]},{sec:"10",title:"Instrument/Control Panels",subjects:["Overhead Panel","Instrument Panel"]},{sec:"20",title:"Equipment Racks",subjects:["Avionics Equipment Racks","Electronic Bays"]}]},
    {num:"40",title:"Multisystem",sections:[{sec:"00",title:"General",subjects:["General"]},{sec:"10",title:"Integrated Systems",subjects:["Multi-System Interactions"]}]},
    {num:"41",title:"Water Ballast",sections:[{sec:"00",title:"General",subjects:["General"]},{sec:"10",title:"Storage",subjects:["Ballast Tanks"]},{sec:"20",title:"Dump",subjects:["Dump Valves"]},{sec:"30",title:"Indicating",subjects:["Quantity Indication"]}]},
    {num:"42",title:"Integrated Modular Avionics",sections:[{sec:"00",title:"General",subjects:["General"]},{sec:"10",title:"Core System",subjects:["Core Processing Module","Input/Output Module"]},{sec:"20",title:"Network Components",subjects:["AFDX Network","Data Concentrators"]},{sec:"30",title:"Power Supply",subjects:["Power Supply Module"]}]},
    {num:"43",title:"Unassigned",sections:[{sec:"00",title:"Reserved",subjects:["Reserved"]}]},
    {num:"44",title:"Cabin Systems",sections:[{sec:"00",title:"General",subjects:["General"]},{sec:"10",title:"Cabin Core System",subjects:["Cabin Management Unit","Network Infrastructure"]},{sec:"20",title:"Inflight Entertainment",subjects:["IFE Servers","Seat Display Units","Audio System"]},{sec:"30",title:"External Communications",subjects:["Passenger SATCOM","Wi-Fi System"]},{sec:"40",title:"Cabin Mass Memory",subjects:["Data Loaders","Mass Storage Devices"]},{sec:"50",title:"Cabin Monitoring",subjects:["Cabin Surveillance","Environmental Monitoring"]}]},
    {num:"45",title:"Onboard Maintenance Systems (OMS)",sections:[{sec:"00",title:"General",subjects:["General"]},{sec:"10",title:"Central Maintenance Computing",subjects:["Central Maintenance Computer","Fault Isolation Procedures"]},{sec:"20",title:"Data Loading",subjects:["Portable Data Loader","Network Data Loading"]},{sec:"30",title:"Electronic Library",subjects:["Electronic Technical Documents","ACARS Data Link"]}]},
    {num:"46",title:"Information Systems",sections:[{sec:"00",title:"General",subjects:["General"]},{sec:"10",title:"Aircraft General Information Systems",subjects:["ACARS","Data Link"]},{sec:"20",title:"Flight Deck Information Systems",subjects:["EFB","Charts System"]},{sec:"30",title:"Maintenance Information Systems",subjects:["OMS","E-Logbook"]},{sec:"40",title:"Passenger Cabin Information Systems",subjects:["Cabin Management"]},{sec:"50",title:"Miscellaneous Information Systems",subjects:["Ground Operations Systems"]}]},
    {num:"47",title:"Inert Gas System",sections:[{sec:"00",title:"General",subjects:["General"]},{sec:"10",title:"Inert Gas Generation",subjects:["OBIGGS","Nitrogen Generation"]},{sec:"20",title:"Distribution",subjects:["Inerting Lines","Control Valves"]},{sec:"30",title:"Indicating",subjects:["Oxygen Concentration Indication"]}]},
    {num:"48",title:"In-Flight Fuel Dispensing",sections:[{sec:"00",title:"General",subjects:["General"]},{sec:"10",title:"Fuel Storage",subjects:["Transfer Tanks"]},{sec:"20",title:"Fuel Distribution",subjects:["Dispensing Pumps","Hose Reel"]},{sec:"30",title:"Indicating",subjects:["Flow Indication","Quantity Indication"]}]},
    {num:"49",title:"Airborne Auxiliary Power (APU)",sections:[{sec:"00",title:"General",subjects:["General"]},{sec:"10",title:"Power Plant",subjects:["APU Compartment","Mounts","Fireseals"]},{sec:"20",title:"Engine",subjects:["APU Engine Assembly","Compressor","Turbine"]},{sec:"30",title:"Engine Fuel and Control",subjects:["Fuel Control Unit","Fuel Metering"]},{sec:"40",title:"Ignition",subjects:["Ignition Exciter","Spark Igniter"]},{sec:"50",title:"Air",subjects:["Bleed Air Valve","Load Control Valve"]},{sec:"60",title:"Engine Controls",subjects:["APU ECU","Start/Stop Controls"]},{sec:"70",title:"Indicating",subjects:["APU EGT","RPM","Oil Pressure"]},{sec:"80",title:"Exhaust",subjects:["APU Exhaust Duct","Exhaust Muffler"]},{sec:"90",title:"Oil",subjects:["APU Oil System","Oil Servicing"]}]},
  ]},
  "STRUCTURE": { color:"#e67e22", icon:"🏗️", chapters:[
    {num:"50",title:"Cargo and Accessory Compartments",sections:[{sec:"00",title:"General",subjects:["General"]},{sec:"10",title:"Cargo Compartments",subjects:["Forward Cargo","Aft Cargo","Bulk Cargo"]},{sec:"20",title:"Cargo Loading Systems",subjects:["Roller Systems","Restraint Systems","PDU"]},{sec:"30",title:"Accessory Compartments",subjects:["Electronics Bay","Equipment Bays"]}]},
    {num:"51",title:"Standard Practices and Structures – General",sections:[{sec:"00",title:"General",subjects:["General"]},{sec:"10",title:"Investigation / Cleanup",subjects:["Damage Investigation","Surface Cleanup"]},{sec:"20",title:"Processes",subjects:["Heat Treatment","Surface Treatment"]},{sec:"30",title:"Materials",subjects:["Metal Alloys","Composite Materials","Adhesives","Sealants"]},{sec:"40",title:"Corrosion Control",subjects:["Corrosion Identification","Corrosion Treatment","Protective Coatings"]},{sec:"50",title:"Fastener Identification",subjects:["Bolt Identification","Rivet Identification"]},{sec:"60",title:"Control Surface Balancing",subjects:["Static Balance","Dynamic Balance"]}]},
    {num:"52",title:"Doors",sections:[{sec:"00",title:"General",subjects:["General"]},{sec:"10",title:"Passenger / Crew Doors",subjects:["Door Structure","Door Mechanism","Escape Slide"]},{sec:"20",title:"Emergency Exits",subjects:["Overwing Exit","Exit Mechanism"]},{sec:"30",title:"Cargo / Baggage Doors",subjects:["Cargo Door Structure","Cargo Door Actuator"]},{sec:"40",title:"Service and Miscellaneous Doors",subjects:["Service Doors","Access Panels"]},{sec:"50",title:"Fixed Interior Doors",subjects:["Cockpit Door","Partition Doors"]},{sec:"60",title:"Entrance Stairs",subjects:["Air Stairs","Stair Mechanism"]},{sec:"70",title:"Door Warning Systems",subjects:["Door Position Sensors","Warning Indicators"]}]},
    {num:"53",title:"Fuselage",sections:[{sec:"00",title:"General",subjects:["General"]},{sec:"10",title:"Forward Section",subjects:["Frame","Skin Panels","Stringers","Floor Structure"]},{sec:"20",title:"Centre Section",subjects:["Frame","Skin Panels","Keel Beam"]},{sec:"30",title:"Tail Section",subjects:["Frame","Skin Panels","Pressure Bulkhead"]},{sec:"40",title:"Attach Fittings",subjects:["Wing Attach Fittings","Stabilizer Attach Fittings"]},{sec:"50",title:"Aerodynamic Fairings",subjects:["Wing-Body Fairing","Belly Fairing"]}]},
    {num:"54",title:"Nacelles / Pylons",sections:[{sec:"00",title:"General",subjects:["General"]},{sec:"10",title:"Nacelle Section",subjects:["Cowl Panels","Nacelle Structure","Thrust Reverser Structure"]},{sec:"20",title:"Pylon Structure",subjects:["Pylon Box","Engine Mounts","Pylon Fairings"]}]},
    {num:"55",title:"Stabilizers",sections:[{sec:"00",title:"General",subjects:["General"]},{sec:"10",title:"Horizontal Stabilizer",subjects:["Stabilizer Structure","Skin Panels","Spars","Ribs"]},{sec:"20",title:"Elevator",subjects:["Elevator Structure","Hinge Fittings","Control Tabs"]},{sec:"30",title:"Vertical Stabilizer",subjects:["Fin Structure","Skin Panels","Spars"]},{sec:"40",title:"Rudder",subjects:["Rudder Structure","Hinge Fittings","Control Tabs"]}]},
    {num:"56",title:"Windows",sections:[{sec:"00",title:"General",subjects:["General"]},{sec:"10",title:"Flight Compartment Windows",subjects:["Windshield Panels","Side Windows","Direct Vision Windows"]},{sec:"20",title:"Passenger Compartment Windows",subjects:["Cabin Windows","Window Shade"]},{sec:"30",title:"Door Windows",subjects:["Passenger Door Windows","Emergency Exit Windows"]},{sec:"40",title:"Inspection Windows",subjects:["Inspection Ports","Camera Windows"]}]},
    {num:"57",title:"Wings",sections:[{sec:"00",title:"General",subjects:["General"]},{sec:"10",title:"Centre Wing",subjects:["Centre Wing Box","Centre Section Spars"]},{sec:"20",title:"Outer Wing",subjects:["Outer Wing Box","Outer Spars","Ribs","Skin Panels"]},{sec:"30",title:"Wing Tip",subjects:["Wing Tip Fairing","Winglet"]},{sec:"40",title:"Leading Edge and Devices",subjects:["Leading Edge Structure","Slat Tracks","Slat Panels"]},{sec:"50",title:"Trailing Edge and Devices",subjects:["Trailing Edge Structure","Flap Tracks","Flap Panels"]},{sec:"60",title:"Ailerons and Elevons",subjects:["Aileron Structure","Hinge Fittings"]},{sec:"70",title:"Spoilers",subjects:["Spoiler Panels","Spoiler Hinges"]},{sec:"80",title:"Attach Fittings",subjects:["Wing-to-Fuselage Fittings","Engine Pylon Fittings"]}]},
    {num:"58",title:"Unassigned",sections:[{sec:"00",title:"Reserved",subjects:["Reserved"]}]},
    {num:"59",title:"Unassigned",sections:[{sec:"00",title:"Reserved",subjects:["Reserved"]}]},
  ]},
  "PROPELLER / ROTOR": { color:"#9b59b6", icon:"🔄", chapters:[
    {num:"60",title:"Standard Practices – Propeller/Rotor",sections:[{sec:"00",title:"General",subjects:["General"]},{sec:"10",title:"Propeller / Rotor Practices",subjects:["Blade Inspection","Hub Inspection","Balancing"]}]},
    {num:"61",title:"Propellers / Propulsors",sections:[{sec:"00",title:"General",subjects:["General"]},{sec:"10",title:"Propeller Assembly",subjects:["Propeller Blades","Hub Assembly","Spinner"]},{sec:"20",title:"Controlling",subjects:["Constant Speed Unit","Propeller Governor","Beta Control"]},{sec:"30",title:"Braking",subjects:["Propeller Brake","Brake Actuator"]},{sec:"40",title:"Indicating",subjects:["RPM Indicator","Synchrophaser"]}]},
    {num:"62",title:"Main Rotor(s)",sections:[{sec:"00",title:"General",subjects:["General"]},{sec:"10",title:"Rotor Blades",subjects:["Blade Structure","Blade Attach Fittings","Blade Erosion Protection"]},{sec:"20",title:"Rotor Head",subjects:["Hub Assembly","Pitch Change Mechanism","Lead-Lag Dampers"]},{sec:"30",title:"Rotor Shaft",subjects:["Rotor Shaft","Shaft Bearings"]},{sec:"40",title:"Indicating",subjects:["Rotor RPM Indication","Blade Track Indication"]}]},
    {num:"63",title:"Main Rotor Drive(s)",sections:[{sec:"00",title:"General",subjects:["General"]},{sec:"10",title:"Engine / Gearbox Coupling",subjects:["Freewheeling Unit","Drive Shaft"]},{sec:"20",title:"Gearbox",subjects:["Main Gearbox","Intermediate Gearbox","Oil System"]},{sec:"30",title:"Mast / Swashplate",subjects:["Rotor Mast","Swashplate Assembly"]},{sec:"40",title:"Indicating",subjects:["Gearbox Chip Detector","Oil Temperature/Pressure"]}]},
    {num:"64",title:"Tail Rotor",sections:[{sec:"00",title:"General",subjects:["General"]},{sec:"10",title:"Rotor Blades",subjects:["Tail Rotor Blades","Blade Attach Fittings"]},{sec:"20",title:"Tail Rotor Head",subjects:["Hub Assembly","Pitch Change Mechanism"]},{sec:"30",title:"Indicating",subjects:["Tail Rotor Indication"]}]},
    {num:"65",title:"Tail Rotor Drive",sections:[{sec:"00",title:"General",subjects:["General"]},{sec:"10",title:"Shafts",subjects:["Tail Rotor Drive Shaft","Hanger Bearings"]},{sec:"20",title:"Gearboxes",subjects:["Intermediate Gearbox","Tail Gearbox"]},{sec:"30",title:"Indicating",subjects:["Chip Detector","Oil Indication"]}]},
    {num:"66",title:"Folding Blades / Pylon",sections:[{sec:"00",title:"General",subjects:["General"]},{sec:"10",title:"Rotor Blades",subjects:["Blade Fold Mechanism","Fold Actuators"]},{sec:"20",title:"Tail Pylon",subjects:["Pylon Fold Mechanism","Pylon Actuator"]},{sec:"30",title:"Controlling / Indicating",subjects:["Fold Control System","Position Indication"]}]},
    {num:"67",title:"Rotors Flight Control",sections:[{sec:"00",title:"General",subjects:["General"]},{sec:"10",title:"Rotor Control",subjects:["Collective Control","Cyclic Control","Mixing Unit"]},{sec:"20",title:"Anti-Torque Rotor Control",subjects:["Tail Rotor Pedals","Anti-Torque Control"]},{sec:"30",title:"Indicating",subjects:["Control Position Indication"]}]},
    {num:"68",title:"Unassigned",sections:[{sec:"00",title:"Reserved",subjects:["Reserved"]}]},
    {num:"69",title:"Unassigned",sections:[{sec:"00",title:"Reserved",subjects:["Reserved"]}]},
    {num:"70",title:"Unassigned",sections:[{sec:"00",title:"Reserved",subjects:["Reserved"]}]},
  ]},
  "POWERPLANT": { color:"#e74c3c", icon:"🔥", chapters:[
    {num:"71",title:"Power Plant",sections:[{sec:"00",title:"General",subjects:["General"]},{sec:"10",title:"Cowling",subjects:["Fan Cowl","Core Cowl","Access Panels"]},{sec:"20",title:"Mounts",subjects:["Engine Mounts","Mount Vibration Isolators"]},{sec:"30",title:"Fireseals",subjects:["Fire Zone Seals","Firewall Fittings"]},{sec:"40",title:"Attach Fittings",subjects:["Engine-to-Pylon Fittings"]},{sec:"50",title:"Electrical Harness",subjects:["Engine Wiring Harness","Connector Identification"]},{sec:"60",title:"Air Intakes",subjects:["Inlet Cowl","Inlet Guide Vanes"]},{sec:"70",title:"Engine Drains",subjects:["Drain Mast","Drain Valves"]}]},
    {num:"72",title:"Engine – Turbine/Turboprop",sections:[{sec:"00",title:"General",subjects:["General"]},{sec:"10",title:"Reduction Gear / Shaft Section",subjects:["Reduction Gearbox","Propeller Shaft"]},{sec:"20",title:"Air Inlet Section",subjects:["Inlet Case","Inlet Guide Vanes"]},{sec:"30",title:"Compressor Section",subjects:["Fan Module","LP Compressor","HP Compressor","Compressor Stator Vanes"]},{sec:"40",title:"Combustion Section",subjects:["Combustion Case","Combustion Liner","Fuel Nozzles","Igniter Plugs"]},{sec:"50",title:"Turbine Section",subjects:["HP Turbine","LP Turbine","Turbine Nozzle Guide Vanes","Turbine Shrouds"]},{sec:"60",title:"Accessory Drives",subjects:["Accessory Gearbox","Drive Pads","Accessory Gear Train"]},{sec:"70",title:"By-Pass Section",subjects:["By-Pass Duct","Thrust Reverser Interface"]},{sec:"80",title:"Propulsor Section",subjects:["Fan Blades","Fan Disk","OGV"]}]},
    {num:"73",title:"Engine – Fuel and Control",sections:[{sec:"00",title:"General",subjects:["General"]},{sec:"10",title:"Distribution",subjects:["Engine Fuel Pump","Filter","Flow Divider","Fuel Manifold"]},{sec:"20",title:"Controlling",subjects:["FADEC / EEC","Hydromechanical Unit","Fuel Metering Unit"]},{sec:"30",title:"Indicating",subjects:["Fuel Flow Meter","Fuel Temperature Sensor"]}]},
    {num:"74",title:"Ignition",sections:[{sec:"00",title:"General",subjects:["General"]},{sec:"10",title:"Electrical Power Supply",subjects:["Ignition Exciter","Power Supply Unit"]},{sec:"20",title:"Distribution",subjects:["Ignition Leads","Ignition Harness"]},{sec:"30",title:"Switches",subjects:["Ignition Selector Switch","Ignition Control"]}]},
    {num:"75",title:"Bleed Air",sections:[{sec:"00",title:"General",subjects:["General"]},{sec:"10",title:"Engine Anti-Icing",subjects:["Inlet Cowl Anti-ice Valve","Anti-ice Ducting"]},{sec:"20",title:"Cooling",subjects:["Turbine Cooling Air","Cooling Air Valves"]},{sec:"30",title:"Compressor Control",subjects:["Variable Bleed Valves","Inter-stage Bleed Valves"]},{sec:"40",title:"Indicating",subjects:["Bleed Pressure Indication","Bleed Temperature Indication"]}]},
    {num:"76",title:"Engine Controls",sections:[{sec:"00",title:"General",subjects:["General"]},{sec:"10",title:"Power Control",subjects:["Throttle Lever","Power Lever","FADEC Interface"]},{sec:"20",title:"Emergency Shutdown",subjects:["Fire Handle","Fuel Shutoff Valve"]}]},
    {num:"77",title:"Engine Indicating",sections:[{sec:"00",title:"General",subjects:["General"]},{sec:"10",title:"Power",subjects:["N1 Tachometer","N2 Tachometer","EPR Gauge","Torque Gauge"]},{sec:"20",title:"Temperature",subjects:["EGT/TGT Indicator","ITT Indicator","CHT Indicator"]},{sec:"30",title:"Analyzers",subjects:["Engine Vibration Monitoring","HUMS"]},{sec:"40",title:"Integrated Engine Instrument Systems",subjects:["EICAS","Engine Display"]}]},
    {num:"78",title:"Exhaust",sections:[{sec:"00",title:"General",subjects:["General"]},{sec:"10",title:"Collector / Tailpipe",subjects:["Exhaust Nozzle","Tailpipe","Exhaust Cone"]},{sec:"20",title:"Noise Suppressor",subjects:["Mixer Nozzle","Noise Suppression Chevrons"]},{sec:"30",title:"Thrust Reverser",subjects:["Reverser Sleeves","Blocker Doors","Reverser Actuators","Reverser Control"]},{sec:"40",title:"Supplemental Air",subjects:["Afterburner","Augmentor"]}]},
    {num:"79",title:"Oil",sections:[{sec:"00",title:"General",subjects:["General"]},{sec:"10",title:"Storage",subjects:["Oil Tank","Oil Tank Vent","Oil Filler Cap"]},{sec:"20",title:"Distribution",subjects:["Oil Pump","Oil Filter","Oil Cooler","Oil Jets"]},{sec:"30",title:"Indicating",subjects:["Oil Pressure Indicator","Oil Temperature Indicator","Oil Quantity Indicator","Chip Detector"]}]},
    {num:"80",title:"Starting",sections:[{sec:"00",title:"General",subjects:["General"]},{sec:"10",title:"Cranking",subjects:["Air Turbine Starter","Electric Starter","Starter Control Valve"]},{sec:"20",title:"Ignition",subjects:["Start Ignition","Continuous Ignition"]}]},
    {num:"81",title:"Turbines (Reciprocating Engines)",sections:[{sec:"00",title:"General",subjects:["General"]},{sec:"10",title:"Power Recovery Turbine",subjects:["PRT Assembly"]},{sec:"20",title:"Turbo-Supercharger",subjects:["Turbocharger Assembly","Wastegate"]}]},
    {num:"82",title:"Water Injection",sections:[{sec:"00",title:"General",subjects:["General"]},{sec:"10",title:"Distribution",subjects:["Water Tank","Water Pump","Injection Nozzles"]},{sec:"20",title:"Indicating",subjects:["Water Quantity Indication","Flow Indication"]}]},
    {num:"83",title:"Accessory Gear Box (Engine Driven)",sections:[{sec:"00",title:"General",subjects:["General"]},{sec:"10",title:"Drive Shaft Section",subjects:["Tower Shaft","Bevel Gears"]},{sec:"20",title:"Gear Box Section",subjects:["AGB Housing","Drive Pads","AGB Oil System"]}]},
    {num:"84",title:"Propulsion Augmentation",sections:[{sec:"00",title:"General",subjects:["General"]},{sec:"10",title:"Jet Assisted Takeoff",subjects:["JATO Bottle Mount","Firing System"]}]},
    {num:"85",title:"Fuel Cell Systems",sections:[{sec:"00",title:"General",subjects:["General"]},{sec:"10",title:"Fuel Cell Stack",subjects:["Cell Stack Assembly","Membrane Electrode Assembly"]},{sec:"20",title:"Fuel Reforming",subjects:["Reformer Unit","Hydrogen Purification"]},{sec:"30",title:"Power Conditioning",subjects:["DC/DC Converter","Power Management"]},{sec:"40",title:"Indicating",subjects:["Voltage Indication","Current Indication","Temperature Monitoring"]}]},
    {num:"86",title:"Unassigned",sections:[{sec:"00",title:"Reserved",subjects:["Reserved"]}]},
    {num:"87",title:"Unassigned",sections:[{sec:"00",title:"Reserved",subjects:["Reserved"]}]},
    {num:"88",title:"Unassigned",sections:[{sec:"00",title:"Reserved",subjects:["Reserved"]}]},
    {num:"89",title:"Unassigned",sections:[{sec:"00",title:"Reserved",subjects:["Reserved"]}]},
    {num:"90",title:"Unassigned",sections:[{sec:"00",title:"Reserved",subjects:["Reserved"]}]},
  ]},
  "MISCELLANEOUS": { color:"#95a5a6", icon:"📋", chapters:[
    {num:"91",title:"Charts",sections:[{sec:"00",title:"General",subjects:["General"]},{sec:"10",title:"Hydraulic Charts",subjects:["Hydraulic Schematic"]},{sec:"20",title:"Electrical Wiring Diagrams",subjects:["Wiring Diagram Index"]}]},
    {num:"92",title:"Electrical Power Multiplexing",sections:[{sec:"00",title:"General",subjects:["General"]},{sec:"10",title:"Data Bus Systems",subjects:["ARINC 429","ARINC 629","MIL-STD-1553"]}]},
    {num:"93",title:"Surveillance",sections:[{sec:"00",title:"General",subjects:["General"]},{sec:"10",title:"TCAS",subjects:["TCAS Computer","Directional Antenna"]},{sec:"20",title:"ADS-B",subjects:["ADS-B Out","ADS-B In"]},{sec:"30",title:"Mode S",subjects:["Mode S Transponder"]}]},
    {num:"94",title:"Weapon System",sections:[{sec:"00",title:"General",subjects:["General"]},{sec:"10",title:"Armament",subjects:["Weapon Mounts","Ejector Racks"]},{sec:"20",title:"Fire Control",subjects:["Fire Control Radar","Weapon Release Computer"]}]},
    {num:"95",title:"Crew Escape and Safety",sections:[{sec:"00",title:"General",subjects:["General"]},{sec:"10",title:"Ejection Seats",subjects:["Seat Structure","Ejection Sequence","Parachute System"]},{sec:"20",title:"Escape Systems",subjects:["Canopy Jettison","Escape Hatch"]}]},
    {num:"96",title:"Missiles, Drones and Telemetry",sections:[{sec:"00",title:"General",subjects:["General"]},{sec:"10",title:"Missiles",subjects:["Missile Launchers","Guidance System"]},{sec:"20",title:"Drones",subjects:["Drone Control","Launch/Recovery"]},{sec:"30",title:"Telemetry",subjects:["Telemetry Transmitter","Data Encoding"]}]},
    {num:"97",title:"Wiring Reporting",sections:[{sec:"00",title:"General",subjects:["General"]},{sec:"10",title:"Wiring Data",subjects:["Wire Identification","Wiring Reports"]}]},
    {num:"98",title:"Meteorological and Atmospheric Research",sections:[{sec:"00",title:"General",subjects:["General"]},{sec:"10",title:"Weather Research",subjects:["Weather Radar","Atmospheric Sensors"]},{sec:"20",title:"Atmospheric Sampling",subjects:["Sampling Probes","Data Recording"]}]},
    {num:"99",title:"Electronic Warfare System",sections:[{sec:"00",title:"General",subjects:["General"]},{sec:"10",title:"Warning Systems",subjects:["Radar Warning Receiver","Missile Approach Warning"]},{sec:"20",title:"Countermeasures",subjects:["Chaff Dispenser","Flare Dispenser","ECM Pod"]}]},
    {num:"100",title:"Unassigned Zones",sections:[{sec:"00",title:"Reserved",subjects:["Reserved"]}]},
  ]},
};
const ISPEC_EXTRA = {
  "iSpec 2200 ADDITIONS": { color:"#1abc9c", icon:"📡", chapters:[
    {num:"104",title:"Airworthiness Limitations (iSpec)",sections:[{sec:"00",title:"General",subjects:["General"]},{sec:"10",title:"ALI – Structures",subjects:["Fatigue Critical Baseline Structure","Damage Tolerance"]},{sec:"20",title:"CMR – Systems",subjects:["Propulsion CMR","Non-Propulsion CMR"]}]},
    {num:"105",title:"Time Limits / Maintenance Checks (iSpec)",sections:[{sec:"00",title:"General",subjects:["General"]},{sec:"10",title:"Maintenance Program",subjects:["Scheduled Maintenance","Task Intervals"]},{sec:"20",title:"Component Time Limits",subjects:["LLP Tracking","On-Condition Components"]}]},
  ]}
};

// ─── STATE ───────────────────────────────────────────────────────────────────
let mode = 'ATA100';
let activeTab = 'browse';
let expandedCats = {};
let expandedChs = {};
let expandedSecs = {};
let bookmarks = [];
try { bookmarks = JSON.parse(localStorage.getItem('ata_bm') || '[]'); } catch {}

function getData() {
  return mode === 'iSpec2200' ? {...ATA_DATA, ...ISPEC_EXTRA} : ATA_DATA;
}
function setMode(m) {
  mode = m;
  document.getElementById('btn-ata100').className = 'mode-btn ' + (m==='ATA100'?'active':'inactive');
  document.getElementById('btn-ispec').className = 'mode-btn ' + (m==='iSpec2200'?'active':'inactive');
  expandedCats={}; expandedChs={}; expandedSecs={};
  render();
}
function setTab(t) {
  activeTab = t;
  document.getElementById('tab-browse').className = 'tab '+(t==='browse'?'active':'inactive');
  document.getElementById('tab-bm').className = 'tab '+(t==='bookmarks'?'active':'inactive');
  render();
}
function toggleBM(key) {
  if(bookmarks.includes(key)) bookmarks = bookmarks.filter(b=>b!==key);
  else bookmarks.push(key);
  try { localStorage.setItem('ata_bm', JSON.stringify(bookmarks)); } catch {}
  document.getElementById('bm-count').textContent = bookmarks.length;
  render();
}
function toggleCat(k){ expandedCats[k]=!expandedCats[k]; render(); }
function toggleCh(k){ expandedChs[k]=!expandedChs[k]; render(); }
function toggleSec(k){ expandedSecs[k]=!expandedSecs[k]; render(); }

// ─── RENDER ──────────────────────────────────────────────────────────────────
function render() {
  const q = document.getElementById('search').value.toLowerCase().trim();
  document.getElementById('bm-count').textContent = bookmarks.length;
  const data = getData();
  const autoExpand = q.length > 0;
  let html = '';

  if (activeTab === 'bookmarks') {
    const bmChapters = [];
    Object.entries(data).forEach(([cat, catData]) => {
      catData.chapters.forEach(ch => {
        if (bookmarks.includes(`${cat}-${ch.num}`)) bmChapters.push({...ch, cat, color: catData.color});
      });
    });
    if (bmChapters.length === 0) {
      html = `<div class="empty"><div class="empty-icon">⭐</div><div>No bookmarks yet.<br>Star chapters while browsing!</div></div>`;
    } else {
      bmChapters.forEach(ch => { html += renderChapter(ch, ch.cat, ch.color, false); });
    }
  } else {
    // Filter
    const filtered = {};
    Object.entries(data).forEach(([cat, catData]) => {
      if (!q) { filtered[cat] = catData; return; }
      const chapters = catData.chapters.filter(ch =>
        ch.num.includes(q) || ch.title.toLowerCase().includes(q) ||
        ch.sections.some(s => s.title.toLowerCase().includes(q) || s.subjects.some(sub => sub.toLowerCase().includes(q)))
      );
      if (chapters.length) filtered[cat] = {...catData, chapters};
    });

    if (Object.keys(filtered).length === 0) {
      html = `<div class="empty"><div class="empty-icon">🔍</div><div>No results found.</div></div>`;
    } else {
      Object.entries(filtered).forEach(([cat, catData]) => {
        const catOpen = expandedCats[cat] || autoExpand;
        html += `<div style="margin-bottom:10px">
          <div class="cat-hdr" onclick="toggleCat('${esc(cat)}')" style="border:1px solid ${catData.color}33;border-left:4px solid ${catData.color}">
            <div class="cat-left">
              <span style="font-size:16px">${catData.icon}</span>
              <span class="cat-title" style="color:${catData.color}">${cat}</span>
              <span class="badge">${catData.chapters.length} chapters</span>
            </div>
            <span class="cat-arrow">${catOpen?'▲':'▼'}</span>
          </div>`;
        if (catOpen) {
          html += `<div class="chapters">`;
          catData.chapters.forEach(ch => { html += renderChapter(ch, cat, catData.color, autoExpand); });
          html += `</div>`;
        }
        html += `</div>`;
      });
    }
  }
  document.getElementById('content').innerHTML = html;
}

function renderChapter(ch, cat, color, autoExpand) {
  const chKey = `${cat}-${ch.num}`;
  const chOpen = expandedChs[chKey] || autoExpand;
  const bm = bookmarks.includes(chKey);
  const unassigned = ch.title.includes('Unassigned') || ch.title === 'Reserved';
  let html = `<div class="ch-card${unassigned?' unassigned':''}">
    <div class="ch-row">
      <div class="ch-num" style="background:${color}22;border:1px solid ${color}55;color:${color}">ATA ${ch.num}</div>
      <div class="ch-info" onclick="${unassigned?'':(`toggleCh('${esc(chKey)}')`)}">
        <div class="ch-name">${ch.title}</div>
        ${!chOpen&&!unassigned?`<div class="ch-hint">${ch.sections.length} sections • tap to expand</div>`:''}
      </div>
      <button class="bm-btn" onclick="toggleBM('${esc(chKey)}')" style="color:${bm?'#f0b429':'#484f58'}">${bm?'⭐':'☆'}</button>
      ${!unassigned?`<button class="toggle-btn" onclick="toggleCh('${esc(chKey)}')">${chOpen?'▲':'▼'}</button>`:''}
    </div>`;

  if (chOpen && !unassigned) {
    html += `<div class="sections-wrap">`;
    ch.sections.forEach(sec => {
      const secKey = `${chKey}-${sec.sec}`;
      const secOpen = expandedSecs[secKey] || autoExpand;
      html += `<div style="margin-bottom:4px">
        <div class="sec-row" onclick="toggleSec('${esc(secKey)}')" style="border-left:3px solid ${color}88">
          <div class="sec-num" style="background:${color}18;color:${color}cc">${sec.sec}</div>
          <span class="sec-title">${sec.title}</span>
          <span class="sec-meta">${sec.subjects.length} subj ${secOpen?'▲':'▼'}</span>
        </div>`;
      if (secOpen) {
        html += `<div class="subjects-wrap">`;
        sec.subjects.forEach(sub => {
          html += `<div class="subj-row"><span class="subj-dot" style="color:${color}">◆</span><span>${sub}</span></div>`;
        });
        html += `</div>`;
      }
      html += `</div>`;
    });
    html += `</div>`;
  }
  html += `</div>`;
  return html;
}

function esc(s){ return s.replace(/'/g,"\\'"); }

// ─── PWA / SERVICE WORKER ────────────────────────────────────────────────────
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').then(reg => {
      console.log('SW registered:', reg.scope);
    }).catch(err => console.log('SW error:', err));
  });
}

// Install prompt
let deferredPrompt;
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  document.getElementById('install-banner').style.display = 'flex';
});
document.getElementById('ib-install-btn').addEventListener('click', async () => {
  if (deferredPrompt) {
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    deferredPrompt = null;
    document.getElementById('install-banner').style.display = 'none';
  }
});
function dismissInstall() {
  document.getElementById('install-banner').style.display = 'none';
}

// Init
render();
</script>
</body>
</html>
