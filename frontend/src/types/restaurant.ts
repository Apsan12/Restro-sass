export interface Restaurant {
  id: string;
  name: string;
  slug?: string;
  email: string;
  phone?: string;
  address?: string;
  logo?: string;
  isActive: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateRestaurantInput {
  restaurant: {
    name: string;
    email: string;
    phone?: string;
    address?: string;
  };

  admin: {
    name: string;
    email: string;
    password: string;
  };

  logo?: File;
}