import { siteSettingsType } from './siteSettings';
import { inicioType } from './homePage';
import { aboutPageType } from './aboutPage';
import { servicesPageType, serviceType } from './service';
import { projectsPageType, projectType } from './project';
import { blogPageType, blogPostType } from './blogPost';
import { spatialExperienceType } from './spatialExperience';
import { categoryType } from './category';
import { authorType } from './author';
import { legalPageType } from './legalPage';
import {contacto} from './contacto';


export const schemaTypes = [
  // Páginas únicas y configuración global
  siteSettingsType,
  inicioType,
  aboutPageType,
  servicesPageType,
  projectsPageType,
  blogPageType,
  spatialExperienceType,
  contacto,

  // Colecciones
  serviceType,
  projectType,
  blogPostType,
  categoryType,
  authorType,
  legalPageType,
];