import { Routes } from '@angular/router';
import { LayoutComponent } from './components/layout/layout.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { FootballComponent } from './pages/football/football.component';
import { LeaguesComponent } from './pages/leagues/leagues.component';
import { LeagueDetailComponent } from './pages/leagues/league-detail.component';
import { TeamsComponent } from './pages/teams/teams.component';
import { TeamDetailComponent } from './pages/teams/team-detail.component';
import { PlayersComponent } from './pages/players/players.component';
import { PlayerDetailComponent } from './pages/players/player-detail.component';
import { CompareComponent } from './pages/compare/compare.component';
import { PlaceholderComponent } from './pages/placeholder/placeholder.component';

export const routes: Routes = [
  {
    path: '',
    component: LayoutComponent,
    children: [
      { path: '', component: DashboardComponent },
      { path: 'football', component: FootballComponent },
      { path: 'leagues', component: LeaguesComponent },
      { path: 'leagues/:id', component: LeagueDetailComponent },
      { path: 'teams', component: TeamsComponent },
      { path: 'teams/:id', component: TeamDetailComponent },
      { path: 'players', component: PlayersComponent },
      { path: 'players/:id', component: PlayerDetailComponent },
      { path: 'compare', component: CompareComponent },
      { path: 'crypto', component: PlaceholderComponent },
      { path: 'news', component: PlaceholderComponent },
      { path: 'community', component: PlaceholderComponent },
      { path: 'ai', component: PlaceholderComponent },
    ]
  },
  { path: '**', redirectTo: '' }
];
