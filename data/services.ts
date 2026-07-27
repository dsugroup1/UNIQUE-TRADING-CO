export interface Service {
  id: string;
  title: string;
  description: string;
}

export const services: Service[] = [
  {
    id: "01",
    title: "TRADING SUPPORT",
    description: "Business-focused support around commercial trading requirements and the coordination involved in moving goods.",
  },
  {
    id: "02",
    title: "GOODS MOVEMENT",
    description: "Practical coordination for commercial goods that need to move between locations.",
  },
  {
    id: "03",
    title: "TRANSPORTATION COORDINATION",
    description: "Support for organizing transportation requirements with attention to communication and execution.",
  },
  {
    id: "04",
    title: "DISTRIBUTION SUPPORT",
    description: "Helping businesses coordinate the movement of goods toward their intended distribution points.",
  },
  {
    id: "05",
    title: "SUPPLY CHAIN SUPPORT",
    description: "Practical support around different stages of commercial movement and distribution.",
  },
  {
    id: "06",
    title: "B2B LOGISTICS",
    description: "Logistics coordination designed around the movement requirements of businesses.",
  },
];
