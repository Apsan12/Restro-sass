import { Request, Response } from "express";

import {
  createRestaurantSchema,
  updateRestaurantSchema,
  updateRestaurantStatusSchema,
} from "../validator/restaurant.validator.js";

import {
  restaurantService,
  RestaurantServiceError,
} from "../services/restaurant.service.js";

// =========================================================
// CREATE RESTAURANT
// =========================================================

export const createRestaurant = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    // multipart/form-data sends nested objects as JSON strings
    let restaurant;
    let admin;

    try {
      restaurant =
        typeof req.body.restaurant === "string"
          ? JSON.parse(req.body.restaurant)
          : req.body.restaurant;

      admin =
        typeof req.body.admin === "string"
          ? JSON.parse(req.body.admin)
          : req.body.admin;
    } catch {
      res.status(400).json({
        success: false,
        message: "Invalid restaurant or admin data format",
      });

      return;
    }

    const validatedData = createRestaurantSchema.parse({
      restaurant,
      admin,
    });

    const logoBuffer = req.file?.buffer;

console.log("Uploaded file:", req.file);
console.log("Logo buffer exists:", !!logoBuffer);

const createdRestaurant =
  await restaurantService.createRestaurant(
    validatedData,
    logoBuffer
  );

    res.status(201).json({
      success: true,
      message: "Restaurant created successfully",
      data: createdRestaurant,
    });
  } catch (error) {
    handleRestaurantControllerError(
      error,
      res,
      "Create restaurant error"
    );
  }
};

// =========================================================
// GET ALL RESTAURANTS
// =========================================================

export const getRestaurants = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const result = await restaurantService.getRestaurants(
      req.query.page as string | undefined,
      req.query.limit as string | undefined
    );

    res.status(200).json({
      success: true,
      message: "Restaurants fetched successfully",
      data: result,
    });
  } catch (error) {
    handleRestaurantControllerError(
      error,
      res,
      "Get restaurants error"
    );
  }
};

// =========================================================
// GET RESTAURANT BY ID
// =========================================================

export const getRestaurantById = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const restaurant =
      await restaurantService.getRestaurantById(
        String(req.params.id)
      );

    res.status(200).json({
      success: true,
      message: "Restaurant fetched successfully",
      data: restaurant,
    });
  } catch (error) {
    handleRestaurantControllerError(
      error,
      res,
      "Get restaurant error"
    );
  }
};

// =========================================================
// UPDATE RESTAURANT
// =========================================================

export const updateRestaurant = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const validatedData =
      updateRestaurantSchema.parse(req.body);

    const updatedRestaurant =
      await restaurantService.updateRestaurant(
        String(req.params.id),
        validatedData
      );

    res.status(200).json({
      success: true,
      message: "Restaurant updated successfully",
      data: updatedRestaurant,
    });
  } catch (error) {
    handleRestaurantControllerError(
      error,
      res,
      "Update restaurant error"
    );
  }
};

// =========================================================
// UPDATE RESTAURANT STATUS
// =========================================================

export const updateRestaurantStatus = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const validatedData =
      updateRestaurantStatusSchema.parse(req.body);

    const updatedRestaurant =
      await restaurantService.updateRestaurantStatus(
        String(req.params.id),
        validatedData.isActive
      );

    res.status(200).json({
      success: true,
      message: "Restaurant status updated successfully",
      data: updatedRestaurant,
    });
  } catch (error) {
    handleRestaurantControllerError(
      error,
      res,
      "Update restaurant status error"
    );
  }
};

// =========================================================
// DELETE / DEACTIVATE RESTAURANT
// =========================================================

export const deleteRestaurant = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const deletedRestaurant =
      await restaurantService.deleteRestaurant(
        String(req.params.id)
      );

    res.status(200).json({
      success: true,
      message: "Restaurant deactivated successfully",
      data: deletedRestaurant,
    });
  } catch (error) {
    handleRestaurantControllerError(
      error,
      res,
      "Delete restaurant error"
    );
  }
};

// =========================================================
// COMMON ERROR HANDLER
// =========================================================

const handleRestaurantControllerError = (
  error: unknown,
  res: Response,
  logMessage: string
): void => {
  if (error instanceof RestaurantServiceError) {
    res.status(error.statusCode).json({
      success: false,
      message: error.message,
    });

    return;
  }

  if (
    error instanceof Error &&
    error.name === "ZodError"
  ) {
    res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: error,
    });

    return;
  }

  console.error(logMessage, error);

  res.status(500).json({
    success: false,
    message: "Internal server error",
  });
};