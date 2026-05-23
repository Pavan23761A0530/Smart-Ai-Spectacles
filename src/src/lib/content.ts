export const contentData = {
  site: {
    title: "Evo-Lens",
    tagline: "Instant Vision, Anywhere",
    description: "AI-driven adaptive eyewear that measures your eyes and corrects vision in real time — clinic-free.",
    fundingGoal: 1000000,
    fundingCurrent: 0,
    currency: "₹",
    demoVideoUrl: "/videos/myclip.mp4",
    contactEmail: "contact@evolens.tech"
  },
  hero: {
    heading: "Evo-Lens",
    subheading: "Instant Vision, Anywhere",
    description: "AI-driven adaptive eyewear that measures your eyes and corrects vision in real time — clinic-free.",
    ctaPrimary: "See Prototype Demo",
    ctaSecondary: "Explore Technology"
  },
  eyeScanning: {
    title: "Eye Scanning Technology",
    description: "Advanced Shack-Hartmann wavefront sensing combined with infrared beam scanning enables precise real-time measurement of optical aberrations.",
    features: [
      "Shack-Hartmann wavefront sensing",
      "IR beam scanning with sub-micron accuracy",
      "Zernike polynomial decomposition",
      "Real-time aberration mapping"
    ],
    snrRange: [0, 100],
    defaultSnr: 75
  },
  edgeAI: {
    title: "Edge AI Processing",
    description: "On-device neural network processes wavefront data and computes lens corrections in under 50ms, ensuring instant adaptation without cloud dependency.",
    pipeline: [
      {
        id: "sensor",
        name: "IR Sensor",
        description: "Captures wavefront data at 60 Hz",
        latency: 5
      },
      {
        id: "preprocessing",
        name: "Preprocessing",
        description: "Noise reduction and normalization",
        latency: 8
      },
      {
        id: "zernike",
        name: "Zernike Extraction",
        description: "Polynomial decomposition of wavefront",
        latency: 12
      },
      {
        id: "regression",
        name: "Regression Model",
        description: "Neural network predicts optimal correction",
        latency: 15
      },
      {
        id: "dac",
        name: "DAC",
        description: "Converts digital signal to analog voltage",
        latency: 3
      },
      {
        id: "lclens",
        name: "LC Lens",
        description: "Adjusts focal power based on voltage",
        latency: 7
      }
    ],
    totalLatency: 50
  },
  lcLens: {
    title: "Liquid Crystal Lens",
    description: "Electronically tunable liquid crystal lens adjusts focal power from -5D to +5D based on applied voltage, providing instant vision correction.",
    voltageRange: [0, 10],
    diopterRange: [-5, 5],
    defaultVoltage: 5,
    responseTime: 50
  },
  hardware: {
    title: "Hardware Architecture",
    description: "Compact, wearable design integrating optical sensors, processing unit, and adaptive optics in eyeglass form factor.",
    components: [
      {
        id: "ir-emitter",
        name: "IR Emitter",
        description: "850nm infrared LED for wavefront illumination",
        cost: 500,
        size: "3mm × 3mm"
      },
      {
        id: "sensor-array",
        name: "Sensor Array",
        description: "CMOS sensor with microlens array for Shack-Hartmann",
        cost: 2500,
        size: "5mm × 5mm"
      },
      {
        id: "processor",
        name: "Edge Processor",
        description: "ARM Cortex-M7 with neural accelerator",
        cost: 1500,
        size: "8mm × 8mm"
      },
      {
        id: "lc-lens",
        name: "LC Lens Module",
        description: "Tunable liquid crystal lens with driver",
        cost: 3000,
        size: "20mm diameter"
      },
      {
        id: "battery",
        name: "Battery",
        description: "Lithium polymer, 8 hours continuous use",
        cost: 800,
        size: "15mm × 5mm × 3mm"
      },
      {
        id: "frame",
        name: "Frame & Optics",
        description: "Lightweight polymer frame with integrated optics",
        cost: 1200,
        size: "Standard eyeglass dimensions"
      }
    ],
    totalBOMCost: 9500,
    reportUrl: "/downloads/evo-lens-technical-report.pdf"
  },
  dashboard: {
    title: "Research Dashboard",
    description: "Real-time telemetry and performance analytics from prototype testing.",
    refreshInterval: 5000,
    powerBI: {
      reportUrl: "https://app.powerbi.com/links/SS1uIlqr-b?ctid=07f3ae2f-c55d-46be-9215-1453785ba103&pbi_source=linkShare",
      reportId: "",
      groupId: "07f3ae2f-c55d-46be-9215-1453785ba103"
    }
  }
};

export type ContentData = typeof contentData;
