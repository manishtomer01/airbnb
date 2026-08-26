import logger from "../config/logger.config";
import Hotel from "../db/models/hotels";
import { createHotelDTO } from "../dto/hotel.dto";
import { NotFoundError } from "../utils/errors/app.error";

export async function createHotel(hotelData: createHotelDTO): Promise<Hotel> {
  const hotel = await Hotel.create({
    name: hotelData.name,
    address: hotelData.address,
    location: hotelData.location,
    rating: hotelData.rating,
    ratingCount: hotelData.ratingCount,
  });
  logger.info(`Hotel created with ID: ${hotel.id}`);
  return hotel;
}

export async function getHotelById(id: number): Promise<Hotel | null> {
  const hotel = await Hotel.findByPk(id);
  if (!hotel) {
    logger.error(`Hotel not found: ${id}`);
    throw new NotFoundError(`Hotel with ID ${id} not found`);
  }
  logger.info(`Hotel found: ${hotel.id}`);
  return hotel;
}
