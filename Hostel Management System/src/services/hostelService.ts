import { Rooms } from "../model/rooms";
import { Resident } from "../model/resident";
import { roomsAvailabity } from "../data/roomData";

export class hostelServices {
  private rooms: Rooms[] = [];
  private resident: Resident[] = [];

  constructor(){

  }
  loadData():void{
    const storeRooms=localStorage.getItem("rooms");
    const storeResidents=localStorage.getItem("residents");
    console.log(storeRooms);
    console.log(storeResidents);
  }
}

