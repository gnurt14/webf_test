import { createBrowserRouter, redirect } from 'react-router';
import { AppProviderWrapper } from './components/AppProviderWrapper';
import { Layout } from './components/Layout';
import { HomePage } from './components/HomePage';
import { ExplorePage } from './components/ExplorePage';
import { LessonPage } from './components/LessonPage';
import { ProfilePage } from './components/ProfilePage';
import { CategoryDetailPage } from './components/CategoryDetailPage';
import { GroupsPage } from './components/GroupsPage';
import { GroupDetailPage } from './components/GroupDetailPage';
import { OnboardingPage } from './components/OnboardingPage';
import { AchievementsPage } from './components/AchievementsPage';
import { ShortsPage } from './components/ShortsPage';
import { PodcastPage } from './components/PodcastPage';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: AppProviderWrapper,
    children: [
      {
        path: '',
        Component: Layout,
        children: [
          { index: true, Component: HomePage },
          { path: 'explore', Component: ExplorePage },
          { path: 'category/:id', Component: CategoryDetailPage },
          { path: 'lesson/:id', Component: LessonPage },
          { path: 'shorts', Component: ShortsPage },
          { path: 'podcast', Component: PodcastPage },
          { path: 'groups', Component: GroupsPage },
          { path: 'groups/:id', Component: GroupDetailPage },
          { path: 'achievements', Component: AchievementsPage },
          { path: 'profile', Component: ProfilePage },
          { path: 'onboarding', Component: OnboardingPage },
          // Redirect old leaderboard route to groups
          { path: 'leaderboard', loader: () => redirect('/groups') },
          // Catch-all: redirect unknown routes to home
          { path: '*', loader: () => redirect('/') },
        ],
      },
    ],
  },
]);