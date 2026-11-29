import { Router } from "express";

import {
  createRestaurant,
  deleteRestaurant,
  getRestaurantById,
  getRestaurants,
  updateRestaurant,
  updateRestaurantStatus,
} from "../controller/restaurant.controller.js";

import { authMiddleware } from "../middleware/auth.middleware.js";
import { authorizeRoles } from "../middleware/role.middleware.js";
import { uploadRestaurantLogo } from "../middleware/upload.middleware.js";
import { AccountRole } from "../models/Account.js";

const restaurantRouter = Router();

// =========================================================
// SUPER ADMIN ONLY
// =========================================================

const superAdminOnly = [
  authMiddleware,
  authorizeRoles(AccountRole.SUPER_ADMIN),
];



restaurantRouter.post(
  "/",
  ...superAdminOnly,
  // (req, _res, next) => { muji lamo jato file nabhara 
  //   console.log("Content-Type:", req.headers["content-type"]);
  //   next();
  // },
  uploadRestaurantLogo,
  createRestaurant
);


restaurantRouter.get(
  "/",
  ...superAdminOnly,
  getRestaurants
);



restaurantRouter.get(
  "/:id",
  ...superAdminOnly,
  getRestaurantById
);



restaurantRouter.patch(
  "/:id",
  ...superAdminOnly,
  updateRestaurant
);



restaurantRouter.patch(
  "/:id/status",
  ...superAdminOnly,
  updateRestaurantStatus
);



restaurantRouter.delete(// this is soft delete, we deactivate instead of permanently deleting data
  "/:id",
  ...superAdminOnly,
  deleteRestaurant
);

export default restaurantRouter;