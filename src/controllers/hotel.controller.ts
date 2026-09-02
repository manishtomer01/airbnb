import { NextFunction, Request, Response } from "express";
import { StatusCodes } from "http-status-codes";
import { createHotelService, deleteHotelService, getAllHotelsService, getHotelByIdService, updateHotelService } from "../services/hotel.service";

export async function createHotelController(req: Request, res: Response, next: NextFunction) {
  const hotelResponse = await createHotelService(req.body);
  res.status(StatusCodes.CREATED).json({
    message: "Hotel created successfully",
    data: hotelResponse,
    success: true,
  });
}

export async function getHotelById(req: Request, res: Response, next: NextFunction) {
  const hotelResponse = await getHotelByIdService(Number(req.params.id));
  res.status(StatusCodes.OK).json({
    message: "Hotel retrieved successfully",
    data: hotelResponse,
    success: true,
  });
}

export async function getAllHotels(req: Request, res: Response, next: NextFunction) {
  const hotelsResponse = await getAllHotelsService();
  res.status(StatusCodes.OK).json({
    message: "Hotels retrieved successfully",
    data: hotelsResponse,
    success: true,
  });
}

export async function updateHotelController(req: Request, res: Response, next: NextFunction) {
  const hotelResponse = await updateHotelService(Number(req.params.id), req.body);
  res.status(StatusCodes.OK).json({
    message: "Hotel updated successfully",
    data: hotelResponse,
    success: true,
  });
}

export async function deleteHotelController(req: Request, res: Response, next: NextFunction) {
  const hotelResponse = await deleteHotelService(Number(req.params.id));
  res.status(StatusCodes.OK).json({
    message: "Hotel soft-deleted successfully",
    data: hotelResponse,
    success: true,
  });
}