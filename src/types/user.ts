export type Role = 'user' | 'officer';
export interface User {
  id: string;
  name: string;
  username: string;
  firstName: string;
  maidenName: string;
  lastName: string;
  image: string;
  email: string;
  birthDate: string;
  phone: string;
  role: Role;
  address: Address;
  age: number
}

export interface Address {
  country: string;
  city: string;
  postalCode: string;
  address: string;
  type: string;
}