const introSummaryData = {
  title: 'Diplora',
  subtitle: 'Mobile health monitoring for older adults',
  lead: 'An Accessible ECG Sensor Companion',
  meta: [
    { label: 'Role', value: 'Flutter Developer & UI/UX Designer' },
    { label: 'Company', value: 'diplora.com', href: 'https://diplora.com' },
    { label: 'Timeline', value: 'September 2025 - January 2026' },
    { label: 'Stack', value: 'Flutter, Dart, Bluetooth BLE, Figma' },
    { label: 'Deliverables', value: 'Research, Personas, Prototype, MVP' },
    { label: 'Context', value: 'Internship' }
  ],
  story: {
    background: 'Diplora is a medical technology company developing an ECG sensor and mobile application for cardiovascular monitoring. During my internship, I worked on the front-end experience for the portable sensor system, which supports continuous monitoring while giving clinicians the detailed information they need.',
    problem: 'Diplora needed an accessible mobile interface for their new wearable ECG sensor. The challenge: designing an app that older adults (75+) could confidently pair via Bluetooth and use daily without frustration, ensuring critical medical data wasn\'t lost due to UX friction.',
    goals: 'I redesigned and developed an accessible Flutter MVP with simpler onboarding, clear sensor pairing guidance, a persistent battery and connection status, and a focused symptom logbook. The goal was to create a trustworthy experience that reassures patients while keeping clinical interpretation with healthcare professionals.'
  }
};

const finalSectionData = {
  columns: [
    {
      title: 'Conclusion',
      items: [
        {
          title: 'Compliance & Impact',
          copy: 'The app stays strictly within non-diagnostic bounds—showing connection, battery, and recording status for patient reassurance while leaving clinical interpretation to healthcare professionals, backed by WCAG 2.1 AA targets (18pt minimum body text, 4.5:1 contrast, 44x44px touch targets) and a simplified 4-step onboarding flow.'
        },
        {
          title: 'Next Steps for Rollout',
          copy: 'For clinical rollout, the next priorities are wiring backend integration for alerts and symptom logging, validating final sensor movement and placement guidance on production hardware, and expanding screen-reader and device coverage testing.'
        }
      ]
    }
  ]
};

const competitorMatrixData = {
  title: 'Competitor Analysis',
  copy: 'Evaluated six connected health apps (AliveCor, myPhonak, Garmin Connect, Omron Connect, Apple Health, FreeStyle LibreLink) to spot onboarding, readability, and guidance gaps across devices.',
  columns: ['Competitor', 'Device Type', 'Onboarding', 'What Works', "What Doesn\'t"],
  rows: [
    ['AliveCor', 'EKG device', '3 steps: Connect -> Place fingers -> Record', 'Real-time EKG feedback, clear finger placement', 'Small text, medical jargon, no animations'],
    ['myPhonak', 'Hearing aid', 'Pairing mode -> Device detection -> Audio test', 'Direct hearing aid connection, large volume controls', 'Technical audio settings assume familiarity'],
    ['Garmin Connect', 'Fitness trackers', 'Device selection -> Bluetooth pairing -> Profile setup', 'Excellent visual pairing guide, clear status indicators', 'Too many features, assumes tech knowledge'],
    ['Omron Connect', 'Blood pressure monitors', 'Model selection -> Auto-pair -> First reading', 'Large health readings, medical focus, clear layout', 'No interactive device guidance'],
    ['Apple Health', 'Various devices', 'Third-party apps -> Permissions -> Data integration', 'System accessibility support, voice control', 'Complex multi-app setup, overwhelming interface'],
    ['FreeStyle LibreLink', 'Glucose monitors', 'Safety warnings -> Account -> Sensor scan tutorial', 'Simple scanning process, audio feedback', 'Medical terminology assumes health literacy']
  ]
};

document.addEventListener('DOMContentLoaded', () => {
  if (window.pdfjsLib) {
    window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.4.120/pdf.worker.min.js';
  }

  if (window.ProjectPageComponents) {
    window.ProjectPageComponents.renderIntroSummary('#intro-summary', introSummaryData);
    window.ProjectPageComponents.renderComparisonMatrix('#competitor-analysis-matrix', competitorMatrixData);
    window.ProjectPageComponents.renderFinalColumns('#final-container', finalSectionData);
  }

  initScrollCue({ threshold: 0.3 });

  window.Portfolio.initContentReveals('body.project-page-standard .project-section p, body.project-page-standard .project-section h3, body.project-page-standard .project-section h4, body.project-page-standard .project-section li, body.project-page-standard .project-section img, body.project-page-standard .project-section iframe, body.project-page-standard #competitor-analysis-matrix .matrix-shell > *, body.project-page-standard .case-study-phase__overview h3, body.project-page-standard .case-study-phase__overview li, body.project-page-standard #intro-summary .intro-heading > *, body.project-page-standard #intro-summary .intro-summary-left > *, body.project-page-standard #intro-summary .intro-meta-item, body.project-page-standard #intro-summary .intro-story-block h2, body.project-page-standard #intro-summary .intro-story-block p, body.project-page-standard .case-study-process h2, body.project-page-standard .case-study-process__step');
  window.Portfolio.initRevealOnScroll();
});

