import { EnvironmentTypes, SiteConfig, footerApp, headerApp, shellApp } from '@openedx/frontend-base';
import { accountApp } from '@openedx/frontend-app-account';
import { adminConsoleApp } from '@openedx/frontend-app-admin-console';
import { authnApp } from '@openedx/frontend-app-authn';
import { authoringApp } from '@openedx/frontend-app-authoring';
import { catalogApp } from '@openedx/frontend-app-catalog';
import { communicationsApp } from '@openedx/frontend-app-communications';
import { discussionsApp } from '@openedx/frontend-app-discussions';
import { gradebookApp } from '@openedx/frontend-app-gradebook';
import { instructorDashboardApp } from '@openedx/frontend-app-instructor-dashboard';
import { learnerDashboardApp } from '@openedx/frontend-app-learner-dashboard';
import { learningApp } from '@openedx/frontend-app-learning';
import { notificationsApp } from '@openedx/frontend-app-notifications';
import { oraGradingApp } from '@openedx/frontend-app-ora-grading';
import { profileApp } from '@openedx/frontend-app-profile';

import '@openedx/frontend-base/shell/style';
import '@openedx/brand-openedx/core.min.css';
import '@openedx/brand-openedx/light.min.css';

const siteConfig: SiteConfig = {
  siteId: 'frontend-template-dev',
  siteName: 'Frontend Template Dev',
  baseUrl: 'http://apps.local.openedx.io:8080',
  lmsBaseUrl: 'http://local.openedx.io:8000',
  cmsBaseUrl: 'http://studio.local.openedx.io:8001',
  loginUrl: 'http://local.openedx.io:8000/login',
  logoutUrl: 'http://local.openedx.io:8000/logout',
  commonAppConfig: {
    SUPPORT_URL: 'https://example.com/help/',
  },

  environment: EnvironmentTypes.DEVELOPMENT,
  apps: [
    shellApp,
    headerApp,
    footerApp,
    accountApp,
    adminConsoleApp,
    authnApp,
    authoringApp,
    catalogApp,
    communicationsApp,
    discussionsApp,
    gradebookApp,
    learnerDashboardApp,
    learningApp,
    {
      ...instructorDashboardApp,
      config: {
        ...instructorDashboardApp.config,
        SUPPORT_URL: 'https://example.com/help/instructor',
      },
    },
    notificationsApp,
    oraGradingApp,
    profileApp,
  ],
  externalRoutes: [
    {
      role: 'org.openedx.frontend.role.logout',
      url: 'http://local.openedx.io:8000/logout'
    },
  ],

  accessTokenCookieName: 'edx-jwt-cookie-header-payload',
};

export default siteConfig;
