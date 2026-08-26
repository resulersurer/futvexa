import { League, Team, Player } from '../models';

export const mockLeagues: League[] = [
  {
    id: 'pl',
    name: 'Premier League',
    country: 'İngiltere',
    logo: '🏴󠁧󠁢󠁥󠁮󠁧󠁿',
    season: '2024/25',
    teamsCount: 20
  },
  {
    id: 'laliga',
    name: 'La Liga',
    country: 'İspanya',
    logo: '🇪🇸',
    season: '2024/25',
    teamsCount: 20
  },
  {
    id: 'bundesliga',
    name: 'Bundesliga',
    country: 'Almanya',
    logo: '🇩🇪',
    season: '2024/25',
    teamsCount: 18
  },
  {
    id: 'seriea',
    name: 'Serie A',
    country: 'İtalya',
    logo: '🇮🇹',
    season: '2024/25',
    teamsCount: 20
  },
  {
    id: 'ligue1',
    name: 'Ligue 1',
    country: 'Fransa',
    logo: '🇫🇷',
    season: '2024/25',
    teamsCount: 18
  },
  {
    id: 'superlig',
    name: 'Süper Lig',
    country: 'Türkiye',
    logo: '🇹🇷',
    season: '2024/25',
    teamsCount: 19
  }
];

export const mockTeams: Team[] = [
  {
    id: 'mci',
    name: 'Manchester City',
    shortName: 'MCI',
    logo: '🔵',
    league: 'pl',
    country: 'İngiltere',
    founded: 1880,
    stadium: 'Etihad Stadium',
    stats: { played: 38, wins: 28, draws: 7, losses: 3, goalsFor: 96, goalsAgainst: 33, points: 91, position: 1 }
  },
  {
    id: 'ars',
    name: 'Arsenal',
    shortName: 'ARS',
    logo: '🔴',
    league: 'pl',
    country: 'İngiltere',
    founded: 1886,
    stadium: 'Emirates Stadium',
    stats: { played: 38, wins: 28, draws: 5, losses: 5, goalsFor: 91, goalsAgainst: 29, points: 89, position: 2 }
  },
  {
    id: 'liv',
    name: 'Liverpool',
    shortName: 'LIV',
    logo: '🔴',
    league: 'pl',
    country: 'İngiltere',
    founded: 1892,
    stadium: 'Anfield',
    stats: { played: 38, wins: 24, draws: 10, losses: 4, goalsFor: 86, goalsAgainst: 41, points: 82, position: 3 }
  },
  {
    id: 'rma',
    name: 'Real Madrid',
    shortName: 'RMA',
    logo: '⚪',
    league: 'laliga',
    country: 'İspanya',
    founded: 1902,
    stadium: 'Santiago Bernabéu',
    stats: { played: 38, wins: 29, draws: 6, losses: 3, goalsFor: 89, goalsAgainst: 29, points: 93, position: 1 }
  },
  {
    id: 'bar',
    name: 'Barcelona',
    shortName: 'BAR',
    logo: '🔵🔴',
    league: 'laliga',
    country: 'İspanya',
    founded: 1899,
    stadium: 'Spotify Camp Nou',
    stats: { played: 38, wins: 26, draws: 7, losses: 5, goalsFor: 82, goalsAgainst: 38, points: 85, position: 2 }
  },
  {
    id: 'bay',
    name: 'Bayern Münih',
    shortName: 'BAY',
    logo: '🔴',
    league: 'bundesliga',
    country: 'Almanya',
    founded: 1900,
    stadium: 'Allianz Arena',
    stats: { played: 34, wins: 25, draws: 5, losses: 4, goalsFor: 93, goalsAgainst: 38, points: 80, position: 1 }
  },
  {
    id: 'int',
    name: 'Inter Milan',
    shortName: 'INT',
    logo: '🔵⚫',
    league: 'seriea',
    country: 'İtalya',
    founded: 1908,
    stadium: 'San Siro',
    stats: { played: 38, wins: 27, draws: 7, losses: 4, goalsFor: 82, goalsAgainst: 28, points: 88, position: 1 }
  },
  {
    id: 'psg',
    name: 'Paris Saint-Germain',
    shortName: 'PSG',
    logo: '🔵🔴',
    league: 'ligue1',
    country: 'Fransa',
    founded: 1970,
    stadium: 'Parc des Princes',
    stats: { played: 34, wins: 26, draws: 6, losses: 2, goalsFor: 86, goalsAgainst: 32, points: 84, position: 1 }
  },
  {
    id: 'gal',
    name: 'Galatasaray',
    shortName: 'GS',
    logo: '🟡🔴',
    league: 'superlig',
    country: 'Türkiye',
    founded: 1905,
    stadium: 'Rams Park',
    stats: { played: 38, wins: 31, draws: 4, losses: 3, goalsFor: 92, goalsAgainst: 28, points: 97, position: 1 }
  },
  {
    id: 'fnb',
    name: 'Fenerbahçe',
    shortName: 'FB',
    logo: '🟡🔵',
    league: 'superlig',
    country: 'Türkiye',
    founded: 1907,
    stadium: 'Şükrü Saracoğlu',
    stats: { played: 38, wins: 29, draws: 5, losses: 4, goalsFor: 88, goalsAgainst: 32, points: 92, position: 2 }
  }
];

export const mockPlayers: Player[] = [
  {
    id: 'halaand',
    name: 'Erling Haaland',
    fullName: 'Erling Braut Haaland',
    nationality: 'Norveç',
    age: 24,
    position: 'FWD',
    team: 'Manchester City',
    teamId: 'mci',
    photo: '⚽',
    stats: { appearances: 36, goals: 30, assists: 5, yellowCards: 3, redCards: 0, minutesPlayed: 3100, rating: 8.7 }
  },
  {
    id: 'salah',
    name: 'Mohamed Salah',
    fullName: 'Mohamed Salah Hamed Mahrous Ghaly',
    nationality: 'Mısır',
    age: 32,
    position: 'FWD',
    team: 'Liverpool',
    teamId: 'liv',
    photo: '⚽',
    stats: { appearances: 37, goals: 22, assists: 14, yellowCards: 2, redCards: 0, minutesPlayed: 3200, rating: 8.5 }
  },
  {
    id: 'saka',
    name: 'Bukayo Saka',
    fullName: 'Bukayo Saka',
    nationality: 'İngiltere',
    age: 23,
    position: 'FWD',
    team: 'Arsenal',
    teamId: 'ars',
    photo: '⚽',
    stats: { appearances: 35, goals: 16, assists: 12, yellowCards: 4, redCards: 0, minutesPlayed: 3000, rating: 8.2 }
  },
  {
    id: 'vinicius',
    name: 'Vinícius Jr.',
    fullName: 'Vinícius José Paixão de Oliveira Júnior',
    nationality: 'Brezilya',
    age: 24,
    position: 'FWD',
    team: 'Real Madrid',
    teamId: 'rma',
    photo: '⚽',
    stats: { appearances: 34, goals: 21, assists: 11, yellowCards: 6, redCards: 1, minutesPlayed: 2900, rating: 8.4 }
  },
  {
    id: 'yamal',
    name: 'Lamine Yamal',
    fullName: 'Lamine Yamal Nasraoui Ebana',
    nationality: 'İspanya',
    age: 17,
    position: 'FWD',
    team: 'Barcelona',
    teamId: 'bar',
    photo: '⚽',
    stats: { appearances: 36, goals: 12, assists: 15, yellowCards: 2, redCards: 0, minutesPlayed: 2800, rating: 8.1 }
  },
  {
    id: 'kane',
    name: 'Harry Kane',
    fullName: 'Harry Edward Kane',
    nationality: 'İngiltere',
    age: 31,
    position: 'FWD',
    team: 'Bayern Münih',
    teamId: 'bay',
    photo: '⚽',
    stats: { appearances: 33, goals: 28, assists: 9, yellowCards: 2, redCards: 0, minutesPlayed: 2900, rating: 8.6 }
  },
  {
    id: 'mbappe',
    name: 'Kylian Mbappé',
    fullName: 'Kylian Mbappé Lottin',
    nationality: 'Fransa',
    age: 26,
    position: 'FWD',
    team: 'Real Madrid',
    teamId: 'rma',
    photo: '⚽',
    stats: { appearances: 35, goals: 24, assists: 8, yellowCards: 3, redCards: 0, minutesPlayed: 3050, rating: 8.5 }
  },
  {
    id: 'rodri',
    name: 'Rodri',
    fullName: 'Rodrigo Hernández Cascante',
    nationality: 'İspanya',
    age: 28,
    position: 'MID',
    team: 'Manchester City',
    teamId: 'mci',
    photo: '⚽',
    stats: { appearances: 32, goals: 8, assists: 10, yellowCards: 8, redCards: 0, minutesPlayed: 2800, rating: 8.3 }
  },
  {
    id: 'bellingham',
    name: 'Jude Bellingham',
    fullName: 'Jude Victor William Bellingham',
    nationality: 'İngiltere',
    age: 21,
    position: 'MID',
    team: 'Real Madrid',
    teamId: 'rma',
    photo: '⚽',
    stats: { appearances: 34, goals: 14, assists: 9, yellowCards: 5, redCards: 0, minutesPlayed: 2900, rating: 8.2 }
  },
  {
    id: 'debruyne',
    name: 'Kevin De Bruyne',
    fullName: 'Kevin De Bruyne',
    nationality: 'Belçika',
    age: 33,
    position: 'MID',
    team: 'Manchester City',
    teamId: 'mci',
    photo: '⚽',
    stats: { appearances: 28, goals: 6, assists: 12, yellowCards: 3, redCards: 0, minutesPlayed: 2300, rating: 8.0 }
  },
  {
    id: 'valverde',
    name: 'Federico Valverde',
    fullName: 'Federico Santiago Valverde Dipetta',
    nationality: 'Uruguay',
    age: 26,
    position: 'MID',
    team: 'Real Madrid',
    teamId: 'rma',
    photo: '⚽',
    stats: { appearances: 36, goals: 7, assists: 8, yellowCards: 7, redCards: 0, minutesPlayed: 3100, rating: 8.0 }
  },
  {
    id: 'messi',
    name: 'Lionel Messi',
    fullName: 'Lionel Andrés Messi Cuccittini',
    nationality: 'Arjantin',
    age: 37,
    position: 'FWD',
    team: 'Inter Miami',
    teamId: 'mia',
    photo: '⚽',
    stats: { appearances: 30, goals: 18, assists: 12, yellowCards: 1, redCards: 0, minutesPlayed: 2600, rating: 8.8 }
  },
  {
    id: 'ronaldo',
    name: 'Cristiano Ronaldo',
    fullName: 'Cristiano Ronaldo dos Santos Aveiro',
    nationality: 'Portekiz',
    age: 39,
    position: 'FWD',
    team: 'Al-Nassr',
    teamId: 'nas',
    photo: '⚽',
    stats: { appearances: 32, goals: 26, assists: 6, yellowCards: 4, redCards: 0, minutesPlayed: 2800, rating: 8.4 }
  },
  {
    id: 'ibrahimovic',
    name: 'Zlatan Ibrahimović',
    fullName: 'Zlatan Ibrahimović',
    nationality: 'İsveç',
    age: 42,
    position: 'FWD',
    team: 'Retired',
    teamId: 'ret',
    photo: '⚽',
    stats: { appearances: 0, goals: 0, assists: 0, yellowCards: 0, redCards: 0, minutesPlayed: 0, rating: 0 }
  },
  {
    id: 'muslera',
    name: 'Fernando Muslera',
    fullName: 'Néstor Fernando Muslera Micol',
    nationality: 'Uruguay',
    age: 38,
    position: 'GK',
    team: 'Galatasaray',
    teamId: 'gal',
    photo: '🧤',
    stats: { appearances: 34, goals: 0, assists: 0, yellowCards: 2, redCards: 0, minutesPlayed: 3060, rating: 7.5 }
  },
  {
    id: 'icardi',
    name: 'Mauro Icardi',
    fullName: 'Mauro Emanuel Icardi Rivero',
    nationality: 'Arjantin',
    age: 31,
    position: 'FWD',
    team: 'Galatasaray',
    teamId: 'gal',
    photo: '⚽',
    stats: { appearances: 32, goals: 22, assists: 5, yellowCards: 4, redCards: 0, minutesPlayed: 2700, rating: 8.0 }
  }
];
