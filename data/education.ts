import type { EducationItem } from "./types";

/**
 * Academic background. Never invents CGPA, GPA, academic rankings, or
 * completed course status beyond supplied facts.
 */
export const education: EducationItem[] = [
  {
    id: "iiitv-icd-btech-cse",
    institution: "Indian Institute of Information Technology Vadodara — International Campus Diu",
    degree: "Bachelor of Technology (B.Tech)",
    discipline: "Computer Science and Engineering",
    period: "2024–2028",
    location: "Diu, India",
    status: "In Progress",
    description:
      "Undergraduate computer science curriculum building foundational rigor across algorithms, databases, operating systems, networking, and software architecture alongside applied AI and multi-agent engineering projects.",
    coursework: [
      "Data Structures and Algorithms",
      "Design and Analysis of Algorithms",
      "Database Management Systems",
      "Operating Systems",
      "Computer Networks",
      "Object-Oriented Programming",
      "Computer Architecture",
      "Software Engineering",
    ],
    highlights: [
      "President — Student Activity Centre (SAC), AY 2026–27",
      "Sports Committee Member, AY 2025–26",
      "Two-time institute debate champion and Best Speaker recognitions",
    ],
    relatedSkillCategoryIds: ["programming", "core-cs", "databases-data"],
  },
];
