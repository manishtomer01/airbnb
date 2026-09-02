import express from "express";
import { createHotelController, deleteHotelController, getAllHotels, getHotelById, updateHotelController } from "../../controllers/hotel.controller";
import { validateRequestBody } from "../../validators";
import { hotelSchema } from "../../validators/hotel.validator";

const hotelRouter = express.Router();
hotelRouter.post("/", validateRequestBody(hotelSchema), createHotelController);
hotelRouter.get("/:id", getHotelById);
hotelRouter.get("/", getAllHotels);
hotelRouter.put("/:id", validateRequestBody(hotelSchema), updateHotelController);
hotelRouter.delete("/:id", deleteHotelController);

export default hotelRouter;
