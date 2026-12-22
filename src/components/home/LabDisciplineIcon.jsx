// Original metrology line-art icons for MAPS calibration disciplines.
// Icons follow the technical/instrument style used across calibration laboratories.
const icons = {
  // Electrical: multimeter with test leads and bolt
  ecl: (
    <>
      <rect x="12" y="6" width="24" height="34" rx="3" />
      <path d="M16 12h16v9H16z" />
      <path d="M26 13.5 21 18h4l-1.5 3 5-4.5h-4z" />
      <circle cx="24" cy="29" r="3.5" />
      <path d="M18 29h2m8 0h2M18 35h12" />
      <path d="M17 6V3m14 3V3" />
    </>
  ),
  // Temperature & Humidity: thermometer + droplet
  thcl: (
    <>
      <path d="M17 8a4 4 0 0 1 8 0v18a7 7 0 1 1-8 0z" />
      <path d="M21 14v14" />
      <circle cx="21" cy="32" r="2.5" />
      <path d="M27 26h4m-4 4h6m-6 4h4" />
      <path d="M36 13c-3 4-5 6.5-5 9a5 5 0 0 0 10 0c0-2.5-2-5-5-9z" />
    </>
  ),
  // Pressure: dial gauge with stem
  pcl: (
    <>
      <circle cx="24" cy="20" r="14" />
      <path d="M24 20l6-6" />
      <circle cx="24" cy="20" r="2" />
      <path d="M14 20h2m20 0h2M24 10v2M17 13l1.5 1.5m13-1.5-1.5 1.5" />
      <path d="M21 34v6h6v-6M18 40h12" />
    </>
  ),
  // Dimension: vernier caliper
  dcl: (
    <>
      <path d="M8 14h32v7H8z" />
      <path d="M12 14v6m4-6v4m4-4v4m4-4v4m4-4v4m4-4v4m4-4v4" />
      <path d="M14 21v18h6v-6h12v6h6V21" />
      <path d="M18 27h12" />
    </>
  ),
  // Force: force gauge with opposing arrows
  fcl: (
    <>
      <rect x="16" y="12" width="16" height="24" rx="3" />
      <circle cx="24" cy="21" r="5" />
      <path d="M24 21l2.5-2.5" />
      <path d="M24 12V6m0 0-3 3m3-3 3 3" />
      <path d="M24 36v6m0 0-3-3m3 3 3-3" />
      <path d="M8 24h6m-6 0 3-3m-3 3 3 3m20-3h6m0 0-3-3m3 3-3 3" />
    </>
  ),
  // Mass: precision balance with calibration weight
  mcl: (
    <>
      <path d="M8 18h32l-4 15H12z" />
      <path d="M24 33v5m-8 0h16" />
      <path d="M14 18l2-8h16l2 8" />
      <rect x="19" y="6" width="10" height="4" rx="1" />
      <path d="M17 27h14" />
    </>
  ),
  // Torque: torque wrench with rotation arc
  tocl: (
    <>
      <circle cx="14" cy="34" r="5" />
      <path d="M17.5 30.5 33 15l-3-3L14.5 27.5" />
      <path d="M33 15l3-3-3-3-2 2" />
      <path d="M27 38a13 13 0 0 0 13-13" />
      <path d="M37 25l3 0 0-3" />
      <path d="M10 40h8" />
    </>
  ),
  // Volume: graduated flask
  vcl: (
    <>
      <path d="M19 7h10M20 7v10l-8 21a3 3 0 0 0 3 4h18a3 3 0 0 0 3-4l-8-21V7" />
      <path d="M16 30h16M18 24h12M21 17h6" />
      <path d="M20 33c3 1.5 5 1.5 8 0" />
    </>
  ),
  // Air Flow & Velocity: three-cup anemometer
  afvcl: (
    <>
      <path d="M24 22v20M17 42h14" />
      <circle cx="24" cy="20" r="2.5" />
      <path d="M24 18V8M24 21l11 5M24 21 13 26" />
      <path d="M19 5a5 5 0 0 0 10 0z" />
      <path d="M35 12a5 5 0 0 0 5 8l-9-4z" />
      <path d="M13 12a5 5 0 0 1-5 8l9-4z" />
    </>
  ),
  // Acoustic & Sound Level: sound level meter with waves
  aslcl: (
    <>
      <rect x="10" y="14" width="16" height="26" rx="3" />
      <circle cx="18" cy="20" r="3.5" />
      <path d="M14 28h8m-8 4h8" />
      <path d="M30 20a8 8 0 0 1 0 14" />
      <path d="M35 15a14 14 0 0 1 0 24" />
    </>
  ),
  // Flow Meter: pipe with turbine and dial
  fmc: (
    <>
      <path d="M6 16h36M6 32h36M10 16v16M38 16v16" />
      <path d="M24 10v22" />
      <circle cx="24" cy="24" r="7" />
      <path d="M24 17v14M17 24h14M19 19l10 10M29 19 19 29" />
      <circle cx="24" cy="24" r="2" />
    </>
  ),
  // Optical & LUX: photometer / light sensor with rays
  olcl: (
    <>
      <circle cx="24" cy="19" r="7" />
      <path d="M24 4v4M24 30v4M9 19h4M35 19h4M13.5 8.5l3 3m15 15 3 3m0-21-3 3m-15 15-3 3" />
      <path d="M18 38h12M20 34v4m8-4v4" />
    </>
  ),
  // Analytical & Water Quality: lab flask with droplet
  ccl: (
    <>
      <path d="M18 7h12M20 7v10l-9 19a3 3 0 0 0 3 4h20a3 3 0 0 0 3-4l-9-19V7" />
      <path d="M15 30c4 2 8-2 12 0s6 1 6 1" />
      <path d="M32 10c-2 3-3.5 4.8-3.5 6.5a3.5 3.5 0 0 0 7 0c0-1.7-1.5-3.5-3.5-6.5z" />
    </>
  ),
  // Acceleration / Vibration: accelerometer block with vibration waveform
  avcl: (
    <>
      <rect x="7" y="16" width="14" height="16" rx="2" />
      <path d="M14 16v-5m-3 0h6" />
      <circle cx="14" cy="24" r="3" />
      <path d="M24 24h3l3-8 4 16 4-8h6" />
      <path d="M7 36h34" />
    </>
  ),
  // Density: hydrometer floating in graduated cylinder
  dencl: (
    <>
      <path d="M12 12h24v28a3 3 0 0 1-3 3H15a3 3 0 0 1-3-3z" />
      <path d="M16 20h16M16 30h16" />
      <path d="M24 7v9m-4-9h8" />
      <path d="M21 16c0 3-3 5-3 9a6 6 0 0 0 12 0c0-4-3-6-3-9z" />
      <path d="M21 27h6" />
    </>
  ),
  // High Voltage: insulator with high-voltage bolt
  hvcl: (
    <>
      <path d="M24 5 15 22h7l-2 13 11-18h-7z" />
      <path d="M8 37h32" />
      <path d="M14 37c2-4 6-6 10-6s8 2 10 6" />
      <path d="M12 41h24" />
    </>
  ),
  // RF & Power: antenna with concentric RF waves
  rfcl: (
    <>
      <path d="M24 24v16M17 40h14" />
      <circle cx="24" cy="18" r="2.5" />
      <path d="M24 15V7M21 10l3-3 3 3" />
      <path d="M17 12a10 10 0 0 0 0 12" />
      <path d="M31 12a10 10 0 0 1 0 12" />
      <path d="M12 8a16 16 0 0 0 0 20" />
      <path d="M36 8a16 16 0 0 1 0 20" />
    </>
  ),
  // Speed / RPM: tachometer dial with rotating pointer
  srcl: (
    <>
      <circle cx="24" cy="22" r="15" />
      <path d="M24 22l8-8" />
      <circle cx="24" cy="22" r="2" />
      <path d="M14 15l-1.5-1.5m21 3 1.5-1.5M24 9v3M11 25h3m20 0h3" />
      <path d="M20 37v5M28 37v5M16 42h16" />
      <path d="M18 29a9 9 0 0 0 12 0" />
    </>
  ),
  // Time & Frequency: clock with sine wave
  tfcl: (
    <>
      <circle cx="24" cy="20" r="13" />
      <path d="M24 12v8l5 3" />
      <path d="M24 7v2M24 31v2M11 20h2M35 20h2" />
      <path d="M8 39h4l3-5 4 10 4-12 4 14 4-9 3 2h4" />
    </>
  ),
};

export default function LabDisciplineIcon({ name, className = "" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {icons[name] || icons.pcl}
    </svg>
  );
}
