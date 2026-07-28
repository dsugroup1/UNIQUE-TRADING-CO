export interface Service {
  id: string;
  title: string;
  description: string;
}

export const services: Service[] = [
  {
    id: "01",
    title: "SEA FREIGHT (FCL & LCL)",
    description: "Reliable and cost-effective ocean freight solutions connecting India with China, Hong Kong, and Indonesia.",
  },
  {
    id: "02",
    title: "AIR CARGO",
    description: "Express air freight services for time-critical shipments across key Asian trade lanes.",
  },
  {
    id: "03",
    title: "CUSTOMS BROKERAGE",
    description: "Expert handling of customs documentation and clearance procedures for smooth cross-border movement.",
  },
  {
    id: "04",
    title: "DOOR TO DOOR DELIVERY",
    description: "End-to-end logistics coordination from supplier warehouse to final destination.",
  },
  {
    id: "05",
    title: "WAREHOUSING & DISTRIBUTION",
    description: "Secure storage and efficient distribution networks to manage your international supply chain.",
  },
  {
    id: "06",
    title: "CROSS-BORDER TRADE",
    description: "Strategic support for businesses navigating international trade regulations and supply chain optimization.",
  },
];
