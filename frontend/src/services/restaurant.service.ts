import api from "@/lib/api";

import type {
  CreateRestaurantInput,
  Restaurant,
} from "@/types/restaurant";

export interface CreateRestaurantResponse {
  success: boolean;
  message: string;
  data: {
    restaurant: Restaurant;
    admin: {
      id: string;
      name: string;
      email: string;
    };
  };
}

export const createRestaurant = async (
  data: CreateRestaurantInput
): Promise<CreateRestaurantResponse> => {
  const formData = new FormData();

  formData.append(
    "restaurant",
    JSON.stringify(data.restaurant)
  );

  formData.append(
    "admin",
    JSON.stringify(data.admin)
  );

  if (data.logo) {
    formData.append("logo", data.logo);
  }

  const response = await api.post<CreateRestaurantResponse>(
    "/restaurants",
    formData
  );

  return response.data;
};