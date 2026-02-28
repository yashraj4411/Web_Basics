import { roomsAvailabity } from "../data/roomData.js";
export class hostelServices {
    constructor() {
        this.rooms = [];
        this.resident = [];
        this.loadData();
    }
    // Looding the data
    loadData() {
        const storeRooms = localStorage.getItem("rooms");
        const storeResidents = localStorage.getItem("residents");
        if (storeRooms) {
            this.rooms = JSON.parse(storeRooms);
        }
        else {
            this.rooms = roomsAvailabity;
        }
        if (storeResidents) {
            this.resident = JSON.parse(storeResidents);
        }
        else {
            this.resident = [];
        }
        console.log(this.rooms);
        console.log(this.resident);
    }
    // Getters for rooms and residents
    get getRooms() {
        return this.rooms;
    }
    get getResidents() {
        return this.resident;
    }
    // Storing Data
    saveData() {
        localStorage.setItem("rooms", JSON.stringify(this.rooms));
        localStorage.setItem("residents", JSON.stringify(this.resident));
    }
    // Add resident
    addResident(name, age, phone, roomNumber, checkIndate) {
        const room = this.rooms.find((r) => r.roomNumber === roomNumber);
        if (!room) {
            throw new Error("Room doesn't exist");
        }
        else if (room.isOccupied) {
            throw new Error("Room is already occupied");
        }
        const newResident = {
            id: Date.now().toString(),
            name: name,
            age: age,
            phone: phone,
            roomNumber: roomNumber,
            checkIndate: checkIndate,
        };
        this.resident.push(newResident);
        room.isOccupied = true;
        this.saveData();
        console.log(this.rooms);
        console.log(this.resident);
    }
    // Deleting resident
    removeResident(residentID) {
        const index = this.resident.findIndex((r) => r.id === residentID);
        if (index == -1) {
            throw new Error("this resident doesn't exist");
        }
        const residnt = this.resident[index];
        const room = this.rooms.find((r) => r.roomNumber == residnt.roomNumber);
        if (!room) {
            throw new Error("room doesn't exist");
        }
        room.isOccupied = false;
        this.resident.slice(index, 1);
        this.saveData();
    }
    // vacent rooms
    getVacantRooms() {
        return this.rooms.filter((r) => !r.isOccupied);
    }
    // occupied rooms
    getOccupiedRooms() {
        return this.rooms.filter((r) => r.isOccupied);
    }
    // rooms states
    getRoomStates() {
        const total = this.rooms.length;
        const occupied = this.getOccupiedRooms().length;
        const vacent = total - occupied;
        return { total, occupied, vacent };
    }
    // Update resident
    // Update resident
    updateResident(residentID, name, age, phone, roomNumber, checkIndate) {
        const index = this.resident.findIndex((r) => r.id === residentID);
        if (index === -1) {
            throw new Error("This resident doesn't exist");
        }
        const existingResident = this.resident[index];
        // Handle room change
        if (roomNumber !== undefined &&
            roomNumber !== existingResident.roomNumber) {
            const newRoom = this.rooms.find((r) => r.roomNumber === roomNumber);
            if (!newRoom) {
                throw new Error("New room doesn't exist");
            }
            if (newRoom.isOccupied) {
                throw new Error("New room is already occupied");
            }
            // Free old room
            const oldRoom = this.rooms.find((r) => r.roomNumber === existingResident.roomNumber);
            if (oldRoom) {
                oldRoom.isOccupied = false;
            }
            // Occupy new room
            newRoom.isOccupied = true;
            existingResident.roomNumber = roomNumber;
        }
        this.saveData();
    }
}
