import type { ExperienceItem } from "./types";

/**
 * Institutional leadership, committee membership, research internship,
 * and volunteering entries — deliberately distinguished by `type` so
 * campus leadership and volunteering are never presented as corporate
 * employment. No unconfirmed team sizes, budgets, or event counts.
 */
export const experience: ExperienceItem[] = [
  {
    id: "sac-president",
    type: "leadership",
    role: "President — Student Activity Centre (SAC)",
    organization: "IIIT Vadodara — International Campus Diu",
    location: "Diu, India",
    startDate: "AY 2026–27",
    current: true,
    summary:
      "Lead Student Activity Centre initiatives across Technical, Sports, Cultural, Academic, and Student Welfare verticals, coordinating student committees, institutional processes, and campus-wide events.",
    responsibilities: [
      "Led overall coordination of the Student Activity Centre alongside General Secretaries and committee members.",
      "Coordinated across Technical, Sports, Cultural, Academic, and Student Welfare verticals.",
      "Managed committee formation, member-selection processes, and interview coordination.",
      "Contributed to institutional event calendar planning and event budget discussions.",
      "Maintained communication with the Office of Student Affairs, faculty, and institutional administration.",
      "Coordinated execution of student activities including Independence Day celebrations and the Unity Run.",
    ],
  },
  {
    id: "sports-committee",
    type: "committee",
    role: "Sports Committee Member",
    organization: "IIIT Vadodara — International Campus Diu",
    location: "Diu, India",
    startDate: "AY 2025–26",
    endDate: "AY 2025–26",
    summary:
      "Participated in institutional sports activities and committee coordination during the 2025–26 academic year.",
  },
  {
    id: "orbitx-intern",
    type: "internship",
    role: "Research Intern — Project Atal Yaan",
    organization: "OrbitX India Aerospace",
    location: "Jaipur, India",
    startDate: "October 2022",
    endDate: "October 2022",
    summary:
      "Gained aerospace research exposure working around reusable launch vehicle concepts, propulsion fundamentals, and launch mechanisms as part of the Atal Yaan project context.",
    responsibilities: [
      "Studied reusable launch vehicle systems and aerospace engineering research concepts.",
      "Explored propulsion concepts and launch mechanism design considerations.",
    ],
    relatedCertificationIds: ["orbitx-atal-yaan"],
  },
  {
    id: "avanti-fellows-mentor",
    type: "volunteering",
    role: "Admission Mentor",
    organization: "Avanti Fellows",
    startDate: "August–September (year pending confirmation)",
    summary:
      "Volunteered to mentor and provide admission guidance for Jawahar Navodaya Vidyalaya (JNV) students.",
    relatedCertificationIds: ["avanti-fellows-mentorship"],
  },
];
