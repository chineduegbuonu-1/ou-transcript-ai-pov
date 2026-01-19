import { Routes } from '@angular/router';
import { DashboardPageComponent } from './pages/dashboard/dashboard-page.component';
import { TranscriptsPageComponent } from './pages/transcripts/transcripts-page.component';
import { UploadPageComponent } from './pages/upload/upload-page.component';
import { UploadWorkflowPageComponent } from './pages/upload-workflow/upload-workflow-page.component';
import { ResultsPageComponent } from './pages/results/results-page.component';
import { ProcessingPageComponent } from './pages/processing/processing-page.component';
import { SettingsPageComponent } from './pages/settings/settings-page.component';
import { SettingsGeneralComponent } from './pages/settings/general/settings-general.component';
import { SettingsSecurityComponent } from './pages/settings/security/settings-security.component';
import { SettingsNotificationsComponent } from './pages/settings/notifications/settings-notifications.component';
import { SettingsPlanComponent } from './pages/settings/plan/settings-plan.component';
import { SettingsBillingComponent } from './pages/settings/billing/settings-billing.component';
import { SettingsTeamComponent } from './pages/settings/team/settings-team.component';
import { SettingsCoursesComponent } from './pages/settings/courses/settings-courses.component';
import { DesignSystemPageComponent } from './pages/design-system/design-system-page.component';

export const routes: Routes = [
    {
        path: '',
        pathMatch: 'full',
        redirectTo: 'dashboard'
    },
    {
        path: 'dashboard',
        component: DashboardPageComponent,
        title: 'Dashboard | OU Transcript AI'
    },
    {
        path: 'transcripts',
        component: TranscriptsPageComponent,
        title: 'Transcripts | OU Transcript AI'
    },
    {
        path: 'upload',
        component: UploadPageComponent,
        title: 'Upload Transcript | OU Transcript AI'
    },
    {
        path: 'upload-workflow',
        component: UploadWorkflowPageComponent,
        title: 'Upload Workflow | OU Transcript AI'
    },
    {
        path: 'processing',
        component: ProcessingPageComponent,
        title: 'Processing Results | OU Transcript AI'
    },
    {
        path: 'results',
        component: ResultsPageComponent,
        title: 'Results | OU Transcript AI'
    },
    {
        path: 'settings',
        component: SettingsPageComponent,
        children: [
            {
                path: '',
                pathMatch: 'full',
                redirectTo: 'general'
            },
            {
                path: 'general',
                component: SettingsGeneralComponent,
                title: 'General Settings | OU Transcript AI'
            },
            {
                path: 'security',
                component: SettingsSecurityComponent,
                title: 'Security Settings | OU Transcript AI'
            },
            {
                path: 'notifications',
                component: SettingsNotificationsComponent,
                title: 'Notification Settings | OU Transcript AI'
            },
            {
                path: 'plan',
                component: SettingsPlanComponent,
                title: 'Plan Settings | OU Transcript AI'
            },
            {
                path: 'billing',
                component: SettingsBillingComponent,
                title: 'Billing Settings | OU Transcript AI'
            },
            {
                path: 'team',
                component: SettingsTeamComponent,
                title: 'Team Settings | OU Transcript AI'
            },
            {
                path: 'courses',
                component: SettingsCoursesComponent,
                title: 'Course Management | OU Transcript AI'
            }
        ]
    },
    {
        path: 'design-system',
        component: DesignSystemPageComponent,
        title: 'Design System | OU Transcript AI'
    }
];
