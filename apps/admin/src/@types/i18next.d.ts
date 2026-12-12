import type classrooms from '../../public/locales/en/classrooms.json';
import type common from '../../public/locales/en/common.json';
import type sidebar from '../../public/locales/en/sidebar.json';
import type systemSettings from '../../public/locales/en/system-settings.json';
import type teachers from '../../public/locales/en/teachers.json';

declare module 'i18next' {
  interface CustomTypeOptions {
    defaultNS: 'common';
    resources: {
      common: typeof common;
      sidebar: typeof sidebar;
      classrooms: typeof classrooms;
      teachers: typeof teachers;
      'system-settings': typeof systemSettings;
    };
  }
}
