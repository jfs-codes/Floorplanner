import { writable } from "svelte/store";
import toast from "svelte-french-toast";
import { socket } from "../util/socket.js";
import { fetchGet, fetchPost, fetchPatch, fetchDelete } from "../util/fetch.js";

function furnitureCustomStore() {
  const { subscribe, set, update } = writable([]);

  let currentProjectId;

  return {
    subscribe,
    set,
    update,

    load: async (projectId) => {
      currentProjectId = projectId;
      const furnitureResult = await fetchGet(`/api/projects/${projectId}/furniture`);

      if (!furnitureResult.data) return;

      set(furnitureResult.data);
    },

    add: async (presetId) => {
      const result = await fetchPost(`/api/projects/${currentProjectId}/furniture`, { preset_id: presetId });

      if (!result.data) {
        toast.error(result.errorMessage);
      } else {
        update((currentFurniture) => [...currentFurniture, result.data]);

        socket.emit("client-adds-furniture", { projectId: currentProjectId, furniture: result.data });
      }
    },

    preview: (id, changes) => {
      update((currentFurniture) => currentFurniture.map((item) => (item.id === id ? { ...item, ...changes } : item)));
    },

    edit: async (id, changes) => {
      const result = await fetchPatch(`/api/projects/${currentProjectId}/furniture/${id}`, changes);

      if (!result.data) {
        toast.error(result.errorMessage);
      } else {
        update((currentFurniture) => currentFurniture.map((item) => (item.id === id ? result.data : item)));

        socket.emit("client-updates-furniture", { projectId: currentProjectId, furniture: result.data });
      }
    },

    remove: async (id) => {
      const result = await fetchDelete(`/api/projects/${currentProjectId}/furniture/${id}`);

      if (!result.data) {
        toast.error(result.errorMessage);
      } else {
        update((currentFurniture) => currentFurniture.filter((item) => item.id !== id));
        toast.success("Furniture deleted");

        socket.emit("client-deletes-furniture", { projectId: currentProjectId, id });
      }
    },
  };
}

export const furniture = furnitureCustomStore();
