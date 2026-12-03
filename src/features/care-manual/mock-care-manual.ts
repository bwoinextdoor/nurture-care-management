export const careManual = {
  patient: "Saphiah Mensah",
  version: "1.3",
  status: "Approved synthetic version",
  approvedBy: "Dr Rowan Hughes · Psychologist",
  published: "2 December 2026",
  reviewDue: "2 March 2027",
  purpose: "A practical, strengths-based guide to supporting Saphiah consistently while preserving her voice, dignity, relationships and professional care plan.",
  strengths: ["Warm sense of humour and strong relationships with familiar people", "Enjoys planning meaningful community activities", "Can communicate choices clearly when given time", "Responds well to predictable routines and collaborative problem-solving"],
  support: ["Explain plans early and show the sequence visually", "Offer two clear choices and allow processing time", "Use one calm communicator when distress begins", "Build quiet breaks into transitions and community activities", "Acknowledge feelings without arguing about them", "Record what helped, including periods of stability, for the next team"],
  challenges: ["Unexpected changes, particularly to familiar staffing or planned activities", "Several people speaking or giving instructions at the same time", "Busy, noisy communal spaces and time pressure", "Waiting without a clear explanation or alternative plan", "Conversations about difficult events before she indicates she is ready"],
  earlySigns: ["Repeated questions about the plan or who is working", "Raised voice, faster speech or moving away from the group", "Reduced tolerance of noise or additional requests", "Pushing objects away or saying that staff are not listening"],
  coRegulation: ["Reduce demands, noise and the number of people present", "Create physical space while maintaining respectful observation", "Offer the visual plan and a known quiet place", "Avoid repeated prompts; agree who will communicate", "Once settled, check wellbeing and agree when to revisit the issue"],
  medicalHistory: {
    summary: "Saphiah has documented long-term health and mental-health support needs. Her authorised plan includes regular medication, physical-health monitoring and access to professional review. No diagnosis has been added to this mock manual because a confirmed diagnosis was not supplied.",
    practice: ["Follow the current authorised prescription and monitoring plan", "Record administration, refusal, omission and PRN outcomes accurately", "Escalate changes in physical or mental presentation to the appropriate clinician", "Do not infer symptoms, change medication or offer clinical recommendations", "Verify diagnoses, allergies and monitoring thresholds against approved source records before production use"],
  },
  family: [
    { relationship: "Mother", importance: "A central source of reassurance, history and emotional connection. Saphiah values regular contact and sharing positive achievements.", support: "Plan calls at agreed times, ask Saphiah what she wishes to share, and involve her mother in reviews only with valid consent and appropriate authority." },
    { relationship: "Brother", importance: "An important peer relationship associated with humour, shared interests and community connection.", support: "Support mutually agreed visits and activities, prepare Saphiah for changes, and respect both siblings' boundaries and privacy." },
    { relationship: "Father", importance: "An important family relationship that contributes to identity, belonging and continuity of personal history.", support: "Facilitate agreed contact, record Saphiah's preferences, and avoid making assumptions about the frequency or form of involvement." },
  ],
  familyPrinciple: "Family involvement is guided by Saphiah's wishes, capacity and consent, safeguarding needs, and the lawful authority of those involved. Important relationships do not create automatic access to clinical records.",
} as const;
