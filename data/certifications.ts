export type Certificate = {
  id: string;
  title: string;
  issuer: string;
  date: string;
  image: string;
  alt: string;
};

export type CertificationFolder = {
  id: string;
  title: string;
  status: string;
  description: string;
  certificates: Certificate[];
};

export const certificationFolders: CertificationFolder[] = [
  {
    id: "leadership",
    title: "Leadership",
    status: "Certificate collection",
    description: "Certificates and milestones in leadership.",
    certificates: [],
  },
  {
    id: "networking",
    title: "Basic Networking",
    status: "Certificate collection",
    description: "Certificates and milestones in basic networking.",
    certificates: [],
  },
  {
    id: "computer-science",
    title: "Computer Science",
    status: "Coming soon",
    description: "A future collection for computer science learning.",
    certificates: [],
  },
];
