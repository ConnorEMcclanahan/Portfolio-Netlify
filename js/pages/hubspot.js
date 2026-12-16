// Draft case-study data for pages/hubspot.html.
// Everything here renders through the shared component API (intro-summary.js,
// final-columns.js) exactly like the other project pages, so the layout stays
// identical. Plain text only: the renderers escape HTML.

const introSummaryData = {
  title: 'End-to-End SaaS Onboarding & Support Ticketing Pipeline',
  subtitle: 'HubSpot CRM pipeline architecture — draft project overview',
  lead: 'A ticket pipeline that carries a client from intake to live: conditional stage validation, tier-based triage and SLA routing, stale-ticket escalation, and a documented handover.',
  meta: [
    { label: 'Role', value: 'Technical Implementation and Workflow Architecture' },
    { label: 'Company', value: 'hubspot.com', href: 'https://www.hubspot.com' },
    { label: 'Context', value: 'Self-directed build in a HubSpot developer sandbox (in progress)' },
    { label: 'Timeline', value: 'Current — closed alpha pass under way' },
    { label: 'Tools Used', value: 'HubSpot CRM, Custom Properties, Ticket Pipelines, Automated Workflows, SLA Routing, Technical Documentation' }
  ],
  story: {
    background: 'Onboarding and support intake in a growing services business usually run on an inbox, a spreadsheet and whatever the account manager remembers. The pipeline below is the small, deliberately strict version of the system that replaces it: one ticket object that carries a client from first contact to live, with the qualification data, ownership and escalation rules attached to the record instead of living in someone\u0027s head.',
    problem: 'Manual client onboarding and support intake often lead to missing qualification data, missed SLA follow-ups, and stalled tickets without clear accountability.',
    goals: {
      intro: 'Design and test a HubSpot ticketing pipeline that stays trustworthy once real people start editing it:',
      items: [
        'Conditional stage validation: a ticket cannot advance without the data the next stage needs.',
        'Tiered triage: Enterprise and Standard clients get the right owner, priority and SLA task automatically.',
        'Stale escalation: a ticket parked on a client for more than three days chases itself.',
        'Clean handover: closing a ticket updates the associated records, sends the summary and schedules a check-in.',
        'Operational documentation: a runbook and data dictionary someone else can follow without asking me.'
      ]
    }
  }
};

const finalSectionData = {
  columns: [
    {
      title: 'Draft status',
      items: [
        {
          title: 'Built and tested',
          copy: 'The pipeline, the four custom properties and the three ticket-based workflows are configured in a HubSpot developer sandbox and exercised against dummy contact, company and ticket records. Nothing here touches live client data.'
        },
        {
          title: 'Design decisions worth defending',
          copy: 'Validation lives on the stage, not in a checklist document, because a rule the system enforces outlives a rule someone is asked to follow. Blocked tickets require a written reason so the escalation email can quote it. The completion automation is scoped to the stage change rather than the ticket status, which is what keeps reopened tickets out of the loop.'
        },
        {
          title: 'Guardrails verified',
          copy: 'Re-enrollment is disabled and enrollment conditions are narrowed so editing a stage twice cannot re-run a workflow. Reopened tickets re-enter at Blocked without re-sending the handover or overwriting the recorded go-live date. Each branch was checked in the execution log before being signed off.'
        },
        {
          title: 'Still to do',
          copy: 'Publish the runbook and data dictionary to GitHub, capture the pipeline and execution-history screenshots, record the 90-second walkthrough, and write up the QA log from the final sandbox pass. Until then this page stays a draft and is marked noindex.'
        }
      ]
    }
  ]
};

document.addEventListener('DOMContentLoaded', () => {
  if (!window.ProjectPageComponents || !window.Portfolio) {
    return;
  }

  window.ProjectPageComponents.renderIntroSummary('#intro-summary', introSummaryData);
  window.ProjectPageComponents.renderFinalColumns('#final-container', finalSectionData);

  window.Portfolio.initContentReveals(
    'body.project-page-standard .project-section p, ' +
    'body.project-page-standard .project-section h3, ' +
    'body.project-page-standard .project-section h4, ' +
    'body.project-page-standard .project-section figcaption, ' +
    'body.project-page-standard .project-section .hs-table, ' +
    'body.project-page-standard .project-section .hs-workflow, ' +
    'body.project-page-standard .project-section .hs-placeholder'
  );
  window.Portfolio.initRevealOnScroll();
});
