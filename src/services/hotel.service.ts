import Hotel from "../db/models/hotels";
import { createHotelDTO } from "../dto/hotel.dto";
import { createHotel, getHotelById } from "../repositories/hotel.repository";

export async function createHotelService(hotelData: createHotelDTO): Promise<Hotel> {
  const hotel = await createHotel(hotelData);
  return hotel;
}

export async function getHotelByIdService(id: number): Promise<Hotel | null> {
  const hotel = await getHotelById(id);
  return hotel;
}
