export interface NavLink {
  href: string;
  label: string;
}

export interface HeroMetric {
  value: string;
  label: string;
}

export interface SocialLink {
  label: string;
  url: string;
}

export interface SiteConfig {
  profile: {
    name: string;
    roleLine: string;
    avatar?: string;
    avatarAlt?: string;
    email: string;
    location: string;
    availability: string;
    socialLinks: SocialLink[];
  };
  navigation: {
    links: NavLink[];
    primaryCtaLabel: string;
    primaryCtaHref: string;
  };
  hero: {
    headline: string;
    bio: string;
    primaryCtaLabel: string;
    primaryCtaHref: string;
    secondaryCtaLabel: string;
    secondaryCtaHref: string;
    image: string;
    imageAlt: string;
    imageCaption: string;
    fallbackTitle: string;
    fallbackSubtitle: string;
    metrics: HeroMetric[];
  };
  projectsSection: {
    eyebrow: string;
    title: string;
    description: string;
    allFilterLabel: string;
    cardActionLabel: string;
    modalCloseLabel: string;
    modalProblemTitle: string;
    modalMethodologyTitle: string;
    modalToolsLabel: string;
  };
  skillsSection: {
    eyebrow: string;
    title: string;
    description: string;
    allFilterLabel: string;
  };
  contactSection: {
    eyebrow: string;
    title: string;
    description: string;
    emailLabel: string;
    copyEmailLabel: string;
    copiedEmailLabel: string;
    availabilityLabel: string;
    socialLabel: string;
    responseSlaText: string;
    submitLabel: string;
    topics: string[];
    formLabels: {
      name: string;
      namePlaceholder: string;
      email: string;
      emailPlaceholder: string;
      topic: string;
      message: string;
      messagePlaceholder: string;
    };
    confirmation: {
      title: string;
      openMailLabel: string;
      resetLabel: string;
    };
  };
  footer: {
    copyrightText: string;
    creditsPrefix: string;
    creditsHighlight: string;
  };
}

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  duration: string;
  featured?: boolean;
  image?: string;
  imageAlt?: string;
  summary: string;
  problem: string;
  methodology: string[];
  results: ProjectMetric[];
  stack: string[];
  repoLabel: string;
  repoUrl: string;
}

export interface SkillItem {
  name: string;
  context: string;
  application: string;
}

export interface SkillGroup {
  number: string;
  title: string;
  category: string;
  description: string;
  items: SkillItem[];
}

export interface LearningMilestone {
  topic: string;
  focus: string;
  reference: string;
}

export interface SkillsData {
  groups: SkillGroup[];
  learning: {
    eyebrow: string;
    title: string;
    description: string;
    milestones: LearningMilestone[];
  };
}
