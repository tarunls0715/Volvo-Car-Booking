import SpecificationTable from "../SpecificationTable";

export default function SpecificationTableExample() {
  const mockSpecs = {
    performance: [
      { label: "Engine", value: "2.0L Turbo + Supercharged + Electric Motor" },
      { label: "Power Output", value: "455 HP" },
      { label: "0-60 mph", value: "5.3 seconds" },
    ],
    safety: [
      { label: "City Safety", value: "Collision Avoidance Technology" },
      { label: "Pilot Assist", value: "Semi-Autonomous Driving" },
    ],
    technology: [
      { label: "Infotainment", value: "9-inch Sensus Touchscreen" },
      { label: "Digital Display", value: "12.3-inch Driver Display" },
    ],
    dimensions: [
      { label: "Length", value: "194.9 inches" },
      { label: "Width", value: "76.5 inches" },
    ]
  };

  return (
    <div className="p-8">
      <SpecificationTable specifications={mockSpecs} />
    </div>
  );
}
