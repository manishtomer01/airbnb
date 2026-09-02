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

export async function getAllHotels(): Promise<Hotel[]> {
  const hotels = await Hotel.findAll({ where: { deletedAt: null } });
  if (!hotels) {
    logger.error(`No hotels found`);
    throw new NotFoundError(`No hotels found`);
  }
  logger.info(`Retrieved ${hotels.length} hotels`);
  return hotels;
}

export async function updateHotel(id: number, hotelData: Partial<createHotelDTO>): Promise<Hotel> {
  const hotel = await Hotel.findByPk(id);
  if (!hotel) {
    logger.error(`Hotel not found: ${id}`);
    throw new NotFoundError(`Hotel with ID ${id} not found`);
  }
  Object.assign(hotel, hotelData);
  await hotel.save();
  logger.info(`Hotel updated with ID: ${hotel.id}`);
  return hotel;
}

export async function deleteHotel(id: number): Promise<boolean> {
  const hotel = await Hotel.findByPk(id);
  if (!hotel) {
    logger.error(`Hotel not found: ${id}`);
    throw new NotFoundError(`Hotel with ID ${id} not found`);
  }
  hotel.deletedAt = new Date();
  await hotel.save();
  logger.info(`Hotel soft-deleted with ID: ${id}`);
  return true;
}
