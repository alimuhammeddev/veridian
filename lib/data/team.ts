import { photos } from "../images";
import type { TeamMember } from "../types";

/** Fictional team profiles used for demonstration purposes. */
export const team: TeamMember[] = [
  {
    id: "eleanor-hart",
    name: "Eleanor Hart",
    role: "Managing Partner",
    bio: "Two decades advising infrastructure owners and public bodies on environmental strategy. Eleanor leads Veridian’s client advisory practice.",
    image: { src: photos.portraitB, alt: "Portrait of Eleanor Hart" },
  },
  {
    id: "daniel-okafor",
    name: "Daniel Okafor",
    role: "Director, Climate Risk",
    bio: "A climate scientist turned risk advisor, Daniel helps organisations translate climate projections into financial and operational decisions.",
    image: { src: photos.portraitD, alt: "Portrait of Daniel Okafor" },
  },
  {
    id: "sofia-lindqvist",
    name: "Sofia Lindqvist",
    role: "Head of ESG & Reporting",
    bio: "Sofia designs ESG data systems and disclosures that withstand assurance, with a background in audit and sustainable finance.",
    image: { src: photos.portraitC, alt: "Portrait of Sofia Lindqvist" },
  },
  {
    id: "marcus-chen",
    name: "Marcus Chen",
    role: "Principal, Energy Transition",
    bio: "A chartered engineer specialising in industrial decarbonisation, renewable procurement and electrified heat.",
    image: { src: photos.portraitA, alt: "Portrait of Marcus Chen" },
  },
  {
    id: "amara-whitfield",
    name: "Amara Whitfield",
    role: "Lead Ecologist, Impact Assessment",
    bio: "Amara leads complex environmental assessments, bringing field ecology and regulatory insight to sensitive development projects.",
    image: { src: photos.portraitE, alt: "Portrait of Amara Whitfield" },
  },
  {
    id: "rafael-moreno",
    name: "Rafael Moreno",
    role: "Senior Consultant, Circular Economy",
    bio: "Rafael works with manufacturers and retailers to redesign material flows, reduce waste and prepare for producer responsibility.",
    image: { src: photos.portraitF, alt: "Portrait of Rafael Moreno" },
  },
];

export const getTeam = () => team;
export const getTeamMember = (id: string) => team.find((m) => m.id === id);
