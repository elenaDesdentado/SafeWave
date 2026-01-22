
export interface Task {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  icon: string;
}

export interface EmergencyContact {
  id: string;
  name: string;
  role: string;
  icon: string;
}

export enum RadioMode {
  WEATHER = 'WEATHER',
  NEWS = 'NEWS',
  MUSIC = 'MUSIC'
}

export interface WeatherAlert {
  title: string;
  description: string;
  active: boolean;
}
