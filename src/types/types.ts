export interface Challenge {
  id: number;
  title: string;
  description: string;
  techs: string[];
  techNames: string[];
  repoUrl: string;
  requirements: string[];
  bonus: string[];
  challengeType: 'mobile' | 'backend' | 'frontend';
}

export interface TechIconProps {
  name: string;
  size?: string;
}