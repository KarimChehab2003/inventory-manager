import type { DocumentData, QueryDocumentSnapshot } from "firebase/firestore";
import { create } from "zustand";

type ModalType = null | "add" | "update" | "adjust" | "history";
type Filters = {
    name: string,
    category: string,
    stockLevel: string
}


export type InventoryStore = {
    modalType: ModalType,
    setModalType: (type: ModalType) => void,
    toggleModal: () => void

    page: number,
    setPage: (p: number) => void,

    cursors: (QueryDocumentSnapshot<DocumentData> | null)[],
    addCursor: (cursor: QueryDocumentSnapshot<DocumentData>) => void,
    resetPagination: () => void,

    filters: Filters
    filterByName: (productName: string) => void,
    filterByCategory: (categoryName: string) => void,
    filterByStockLevel: (stockLevel: string) => void
}

export const useInventoryStore = create<InventoryStore>((set) => ({
    modalType: null,
    setModalType: (type) => set({ modalType: type }),
    toggleModal: () => set({ modalType: null }),

    page: 0,
    setPage: (p) => set({ page: p }),

    cursors: [null],
    addCursor: (cursor) => set((state) => ({ cursors: [...state.cursors, cursor] })),
    resetPagination: () => set(() => ({
        page: 0,
        cursors: [null]
    })),

    filters: {
        name: "",
        category: "All Categories",
        stockLevel: "All Stock Levels"
    },
    filterByName: (productName) => set((state) => ({ filters: { ...state.filters, name: productName } })),
    filterByCategory: (categoryName) => set((state) => ({ filters: { ...state.filters, category: categoryName } })),
    filterByStockLevel: (stockLevel) => set((state) => ({ filters: { ...state.filters, stockLevel: stockLevel } }))
}))

export const selectModalState = (state: InventoryStore) => state.modalType
export const selectOpenModal = (state: InventoryStore) => state.setModalType
export const selectToggleModal = (state: InventoryStore) => state.toggleModal;
export const selectPage = (state: InventoryStore) => state.page
export const selectSetPage = (state: InventoryStore) => state.setPage
export const selectCursors = (state: InventoryStore) => state.cursors
export const selectAddCursor = (state: InventoryStore) => state.addCursor
export const selectFilters = (state: InventoryStore) => state.filters
export const selectFilterByName = (state: InventoryStore) => state.filterByName
export const selectFilterByCategory = (state: InventoryStore) => state.filterByCategory
export const selectFilterByStockLevel = (state: InventoryStore) => state.filterByStockLevel
