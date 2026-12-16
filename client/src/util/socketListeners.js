import { socket } from "./socket.js";
import { rooms } from "../stores/roomsStore.js";
import { furniture } from "../stores/furnitureStore.js";
import { cursors } from "../stores/cursorsStore.js";

export function setUpSocketListeners() {
  socket.on("server-sends-room", (newRoom) => {
    rooms.update((currentRooms) => [...currentRooms, newRoom]);
  });

  socket.on("server-sends-furniture", (newFurniture) => {
    furniture.update((currentFurniture) => [...currentFurniture, newFurniture]);
  });

  socket.on("server-sends-updated-room", (updatedRoom) => {
    rooms.update((currentRooms) => currentRooms.map((room) => (room.id === updatedRoom.id ? updatedRoom : room)));
  });

  socket.on("server-sends-updated-furniture", (updatedFurniture) => {
    furniture.update((currentFurniture) =>
      currentFurniture.map((item) => (item.id === updatedFurniture.id ? updatedFurniture : item)),
    );
  });

  socket.on("server-sends-deleted-room", (deletedRoomId) => {
    rooms.update((currentRooms) => currentRooms.filter((room) => room.id !== deletedRoomId));
  });

  socket.on("server-sends-deleted-furniture", (deletedFurnitureId) => {
    furniture.update((currentFurniture) => currentFurniture.filter((item) => item.id !== deletedFurnitureId));
  });

  socket.on("server-sends-cursor", (newCursor) => {
    cursors.update((currentCursors) => [
      ...currentCursors.filter((cursor) => cursor.socketId !== newCursor.socketId),
      newCursor,
    ]);
  });

  socket.on("server-sends-removed-cursor", (removedSocketId) => {
    cursors.update((currentCursors) => currentCursors.filter((cursor) => cursor.socketId !== removedSocketId));
  });
}
