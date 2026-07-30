import { ShowScheduleItem, GamingMachine } from '../types';

export const SHOW_SCHEDULE: ShowScheduleItem[] = [
  {
    time: '10:30 AM',
    title: 'Morning Sand Digger Warmup',
    description: 'Watch our hydraulic CAT 302 Mini Excavator fill the gravel beds with precision movements.',
    vehicle: 'CAT 302 Mini Excavator',
    status: 'completed'
  },
  {
    time: '01:00 PM',
    title: 'Backhoe Obstacle Challenge',
    description: 'Operator demonstrates pinpoint agility picking up soccer balls using excavator bucket claws!',
    vehicle: 'JCB 3CX Backhoe',
    status: 'live'
  },
  {
    time: '04:00 PM',
    title: 'Dump Truck Sand Delivery & Dig Show',
    description: 'Live payload unloading and sand sculpture building in front of the café glass gallery.',
    vehicle: 'Volvo A25G Articulated Hauler',
    status: 'upcoming'
  },
  {
    time: '07:30 PM',
    title: 'Night Glow Hydraulic Show & Light Demonstration',
    description: 'Illuminated excavator choreography synchronized with sound effects and neon LED strobes.',
    vehicle: 'Full Fleet Choreography',
    status: 'upcoming'
  }
];

export const GAMING_RIGS: GamingMachine[] = [
  {
    id: 'ps5-station-1',
    name: 'PS5 Fighting Arena #1',
    type: 'Console',
    games: ['Street Fighter 6', 'Tekken 8', 'Guilty Gear Strive', 'Mortal Kombat 1'],
    status: 'Available'
  },
  {
    id: 'ps5-station-2',
    name: 'PS5 Fighting Arena #2',
    type: 'Console',
    games: ['Super Smash Bros Ultimate', 'Tekken 8', 'Dragon Ball Sparking! ZERO'],
    status: 'In Match'
  },
  {
    id: 'pc-rig-1',
    name: 'RTX 4080 High-FPS PC Station Alpha',
    type: 'PC Rig',
    games: ['Valorant', 'Counter-Strike 2', 'Rocket League', 'Fortnite', 'Overwatch 2'],
    status: 'Available'
  },
  {
    id: 'pc-rig-2',
    name: 'RTX 4080 High-FPS PC Station Bravo',
    type: 'PC Rig',
    games: ['Valorant', 'Apex Legends', 'League of Legends', 'Rocket League'],
    status: 'Reserved'
  },
  {
    id: 'arcade-retro',
    name: 'Retro Arcade Construction Sim Station',
    type: 'Arcade Cabinet',
    games: ['Construction Simulator VR', 'Heavy Equipment Operator Sim', 'Pac-Man'],
    status: 'Available'
  }
];
