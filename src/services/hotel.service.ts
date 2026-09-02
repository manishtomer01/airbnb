import Hotel from "../db/models/hotels";
import { createHotelDTO } from "../dto/hotel.dto";
import { createHotel, deleteHotel, getAllHotels, getHotelById, updateHotel } from "../repositories/hotel.repository";

export async function createHotelService(hotelData: createHotelDTO): Promise<Hotel> {
  const hotel = await createHotel(hotelData);
  return hotel;
}

export async function getHotelByIdService(id: number): Promise<Hotel | null> {
  const hotel = await getHotelById(id);
  return hotel;
}

export async function getAllHotelsService(): Promise<Hotel[]> {
  const hotels = await getAllHotels();
  return hotels;
}

export async function updateHotelService(id: number, hotelData: Partial<createHotelDTO>): Promise<Hotel> {
  const hotel = await updateHotel(id, hotelData);
  return hotel;
}

export async function deleteHotelService(id: number): Promise<boolean> {
  const response = await deleteHotel(id);
  return response;
}