export interface MenuItem {
  id: string;
  name: string;
  category: 'coffee' | 'desserts' | 'bites' | 'drinks' | 'kids';
  price: number;
  description: string;
  image: string;
  popular?: boolean;
  dietary?: string[];
  customizations?: {
    milk?: string[];
    temperature?: string[];
    syrups?: string[];
    sides?: string[];
  };
}

export interface CartItem {
  id: string;
  menuItem: MenuItem;
  quantity: number;
  selectedMilk?: string;
  selectedTemp?: string;
  selectedSyrups?: string[];
  selectedSides?: string[];
  notes?: string;
}

export interface BookingDetails {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  partySize: number;
  seatingArea: 'excavator-pit' | 'gaming-lounge' | 'standard-cafe' | 'sandbox-family';
  specialRequests: string;
}

export interface ShowScheduleItem {
  time: string;
  title: string;
  description: string;
  vehicle: string;
  status: 'upcoming' | 'live' | 'completed';
}

export interface GamingMachine {
  id: string;
  name: string;
  type: 'Console' | 'PC Rig' | 'Arcade Cabinet';
  games: string[];
  status: 'Available' | 'In Match' | 'Reserved';
}
