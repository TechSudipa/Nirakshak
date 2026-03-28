import { IPCSection, LegalCase, ExtractedEntities } from '../types';

export const demoIncidentText = "A person assaulted another individual with a knife near a marketplace causing injury. The victim sustained deep wounds and was immediately rushed to the hospital. Multiple witnesses at the scene reported seeing the accused fleeing from the location.";

export const demoExtractedEntities: ExtractedEntities = {
  people: ['Accused', 'Victim', 'Witnesses'],
  locations: ['Public Marketplace', 'Hospital'],
  weapons: ['Knife'],
  actions: ['Assault', 'Injury', 'Fleeing'],
  crimeType: 'Assault with Weapon'
};

export const demoIPCSections: IPCSection[] = [
  {
    section: 'IPC 324',
    title: 'Voluntarily causing hurt by dangerous weapons or means',
    description: 'Whoever, except in the case provided for by section 334, voluntarily causes hurt by means of any instrument for shooting, stabbing or cutting, or any instrument which, used as weapon of offence, is likely to cause death.',
    confidence: 0.92
  },
  {
    section: 'IPC 307',
    title: 'Attempt to murder',
    description: 'Whoever does any act with such intention or knowledge, and under such circumstances that, if he by that act caused death, he would be guilty of murder, shall be punished with imprisonment.',
    confidence: 0.78
  },
  {
    section: 'IPC 323',
    title: 'Punishment for voluntarily causing hurt',
    description: 'Whoever, except in the case provided for by section 334, voluntarily causes hurt, shall be punished with imprisonment which may extend to one year, or with fine which may extend to one thousand rupees, or with both.',
    confidence: 0.65
  }
];

export const demoLegalCases: LegalCase[] = [
  {
    id: '1',
    case_title: 'State v. Ramesh Kumar',
    case_number: 'CRL-2019-0234',
    summary: 'The accused was convicted under IPC 324 for voluntarily causing hurt with a sharp weapon. The court observed that the injury was grievous in nature and awarded imprisonment for 3 years.',
    ipc_sections: ['IPC 324', 'IPC 323'],
    verdict: 'Convicted',
    year: 2019
  },
  {
    case_title: 'Rajendra Singh v. State',
    case_number: 'CRL-2020-0567',
    summary: 'Case involving assault with knife in a public place. The accused was charged under IPC 307 for attempt to murder but was convicted under IPC 324 due to lack of intention to kill.',
    ipc_sections: ['IPC 307', 'IPC 324'],
    verdict: 'Convicted under IPC 324',
    year: 2020
  },
  {
    case_title: 'State v. Mohan Lal',
    case_number: 'CRL-2021-0892',
    summary: 'The accused attacked the victim with a knife near a marketplace. Multiple witnesses testified. Convicted under IPC 324 with 4 years imprisonment.',
    ipc_sections: ['IPC 324', 'IPC 504'],
    verdict: 'Convicted',
    year: 2021
  }
];

export const demoFIRData = {
  fir_number: 'FIR/2024/001234',
  complainant_name: 'Ramesh Kumar',
  complainant_address: '123, MG Road, Sector 15, New Delhi - 110001',
  complainant_contact: '+91 98765 43210',
  incident_summary: demoIncidentText,
  location: 'Sadar Bazaar Marketplace, New Delhi',
  date_of_incident: '2024-03-15T14:30:00',
  witness_details: 'Three witnesses present at the scene: 1) Suresh Sharma (Shop Owner), 2) Priya Singh (Passerby), 3) Vikram Rao (Vendor)',
  evidence_details: 'Knife recovered from scene, CCTV footage from nearby shops, Medical report of victim showing deep laceration wounds',
  officer_remarks: 'Accused identified through witness statements and CCTV footage. Investigation ongoing to locate and apprehend the accused.'
};

export const demoChatHistory = [
  {
    id: '1',
    message: 'Explain IPC 324',
    response: 'IPC Section 324 deals with "Voluntarily causing hurt by dangerous weapons or means". This section applies when a person voluntarily causes hurt to another using:\n\n1. Any instrument for shooting, stabbing, or cutting\n2. Any substance known to be dangerous to human life\n3. Fire or heated substance\n4. Poison or corrosive substance\n5. Any means likely to cause death\n\nPunishment: Imprisonment up to 3 years, or fine, or both. If the offense is committed in a sudden fight without premeditation, the punishment may be reduced.\n\nKey difference from IPC 323: The use of dangerous weapons or means elevates simple hurt to this more serious offense.'
  }
];

export const riskAnalytics = {
  riskScore: 75,
  severity: 'high',
  factors: [
    { name: 'Weapon Involved', impact: 'High', score: 25 },
    { name: 'Public Place', impact: 'Medium', score: 15 },
    { name: 'Serious Injury', impact: 'High', score: 20 },
    { name: 'Multiple Witnesses', impact: 'Low', score: 10 },
    { name: 'Evidence Available', impact: 'Medium', score: 5 }
  ],
  recommendations: [
    'Immediate arrest warrant recommended',
    'Medical evidence preservation critical',
    'CCTV footage analysis priority',
    'Witness statements to be recorded within 24 hours'
  ]
};
