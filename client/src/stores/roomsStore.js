import { writable } from "svelte/store";
import toast from "svelte-french-toast";
import { socket } from "../util/socket.js";
import { fetchGet, fetchPost, fetchPatch, fetchDelete } from "../util/fetch.js";

function roomsCustomStore() {
  const { subscribe, set, update } = writable([]);

  let currentProjectId;

  return {
    subscribe,
    set,
    update,

    load: async (projectId) => {
      currentProjectId = projectId;
      const roomResult = await fetchGet(`/api/projects/${projectId}/rooms`);

      if(!roomResult.data) return;
      
      set(roomResult.data);
    },

    add: async () => {
      const result = await fetchPost(`/api/projects/${currentProjectId}/rooms`, {});

      if (!result.data) {
        toast.error(result.errorMessage);
      } else {
        update((currentRooms) => [...currentRooms, result.data]);

        socket.emit("client-adds-room", { projectId: currentProjectId, room: result.data });
      }
    },

    preview: (id, changes) =>
      update((currentRooms) => currentRooms.map((room) => (room.id === id ? { ...room, ...changes } : room))),

    edit: async (id, changes) => {
      const result = await fetchPatch(`/api/projects/${currentProjectId}/rooms/${id}`, changes);

      if (!result.data) {
        toast.error(result.errorMessage);
      } else {
        update((currentRooms) => currentRooms.map((room) => (room.id === id ? result.data : room)));

        socket.emit("client-updates-room", { projectId: currentProjectId, room: result.data });
      }
    },

    remove: async (id) => {
      const result = await fetchDelete(`/api/projects/${currentProjectId}/rooms/${id}`);

      if (!result.data) {
        toast.error(result.errorMessage);
      } else {
        update((currentRooms) => currentRooms.filter((room) => room.id !== id));
        toast.success("Room deleted");

        socket.emit("client-deletes-room", { projectId: currentProjectId, id });
      }
    },
  };
}

export const rooms = roomsCustomStore();
