// Swapmod Kit G-code sequences — v02-00
// Used by app_d.js when building .swap.3mf exports.
// Variable names must stay: _1n1_gC0d3, _5vvAp_gC0d3, model_settings_template

// --- Plate load only (first plate / load sequence) ---
const PLATE_LOAD_ONLY_LINES = [
  "",
  "; swap start plate load only / v 02-00 ",
  "G0 Z30; ",
  "G28 X Y; ",
  "G0 X-14 F5000;  park extruder ",
  "G0 Y-4 F5000; grab ",
  " G1 Y150;  pull and fix the plate",
  "G0 Y140 F100; pull and fix the new plate ",
  "  G0 Y115 F500; jump over the hook ",
  " G0 Y180 F2000; pull",
  " G4 P500; wait  ",
  " G0 Y186.5 F200; fix the plate",
  " G4 P500; wait  ",
  " G0 Y3 F5000; back ",
  " G0 Y-5 F200; snap ",
  "G4 P500; wait  ",
  " G0 Y10 F1000; load ",
  " G0 Y20 F15000; ready ",
  " ; wsap end plate load only ",
  "",
];

// --- Full plate swap (between plates) ---
const FULL_SWAP_LINES = [
  "",
  ";swap start / v 02-00 ",
  "G0 X-14 F5000;  park extruder ",
  "G0 Z175; move Z to the top ",
  "G0 Y-5 F2000;  ",
  "  G0 Y186.5 F2000;  ",
  "  G0 Y182 F10000; move plate to ejecting position ",
  "G0 Z180; prepare the lift",
  "G0 Z186 ; trigger lift ",
  "G0 Y120 F500; lift the plate ",
  "G0 Y-4 Z175 F1000; slide previous plate and hook new plate",
  "G0 Y69 F1000; release lifter ",
  "G0 Y50 F1000; release lifter ",
  "G0 Y69 F1000; release lifter ",
  "G0 Y50 F1000; release lifter ",
  "G0 Y130 F1000; pull new plate ",
  "G0 Y150 F500; fix the new plate ",
  "G0 Y140 F100; release back hoock ",
  "G0 Y115 F500; jump over the front hook ",
  "G0 Y25 F500; slide down previous plate ",
  "G0 Y85 F1000; gently push the old plate",
  "G0 Y180 F2000; pull the new plate ",
  "G4 P500; wait  ",
  "G0 Y186.5 F200;  fix the new plate and release previous plate ",
  "G4 P500; wait  ",
  "G0 Y3 F3000; prepare new plate to be snapped to the hetbed",
  "G0 Y-5 F200; snap the new plate on the front side ",
  "G4 P500; wait  ",
  "G0 Y10 F1000; snap the new plate on the back side",
  "G0 Y20 F2000;  ",
  "G0 Z150 ; ",
  "G4 P1000; wait  ",
  ";swap end ",
  "",
];

const _1n1_gC0d3 = PLATE_LOAD_ONLY_LINES.join("\n");
const _5vvAp_gC0d3 = FULL_SWAP_LINES.join("\n");

// --- Bambu Studio plate metadata template (trailing space after </config> is intentional) ---
const model_settings_template = `<?xml version="1.0" encoding="UTF-8"?>
<config>
  <plate>
    <metadata key="plater_id" value="1"/>
    <metadata key="plater_name" value=""/>
    <metadata key="locked" value="false"/>
    <metadata key="gcode_file" value="Metadata/plate_1.gcode"/>
    <metadata key="thumbnail_file" value="Metadata/plate_1.png"/>
    <metadata key="top_file" value="Metadata/top_1.png"/>
    <metadata key="pick_file" value="Metadata/pick_1.png"/>
    <metadata key="pattern_bbox_file" value="Metadata/plate_1.json"/>
  </plate>
</config> `;
