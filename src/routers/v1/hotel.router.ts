import express from "express";
import { createHotelController, getHotelById } from "../../controllers/hotel.controller";
import { validateRequestBody } from "../../validators";
import { hotelSchema } from "../../validators/hotel.validator";

const hotelRouter = express.Router();
hotelRouter.post("/", validateRequestBody(hotelSchema), createHotelController); // TODO: Resolve this TS compilation issue
hotelRouter.get("/:id", getHotelById); // TODO: Resolve this TS compilation issue

export default hotelRouter;
