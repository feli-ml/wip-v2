import projectsJson from './projects.json';
import siteJson from './site.json';
import skillsJson from './skills.json';
import type { ProjectItem, SiteConfig, SkillsData } from '../types/portfolio';

export const siteConfig: SiteConfig = siteJson;
export const projectsList: ProjectItem[] = projectsJson as ProjectItem[];
export const skillsData: SkillsData = skillsJson;

export const projectCategories: string[] = [
  siteConfig.projectsSection.allFilterLabel,
  ...Array.from(new Set(projectsList.map((project) => project.category))),
];

export const skillCategories: string[] = [
  siteConfig.skillsSection.allFilterLabel,
  ...Array.from(new Set(skillsData.groups.map((group) => group.category))),
];
