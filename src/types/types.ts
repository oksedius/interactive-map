export interface User {
  id: number;
  name: string;
  lat: number;
  lon: number;
  city: string;
  interests: string[];
}

export interface MapFilterProps {
  value: string;
  onChange: (value: string) => void;
}

export interface UserMarkerProps {
  user: User;
}
