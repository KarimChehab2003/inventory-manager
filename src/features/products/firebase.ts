import { db } from "../../services/firebase";
import { collection, getDocs, addDoc, updateDoc, deleteDoc, doc, query, orderBy, limit, startAfter, QueryDocumentSnapshot, type DocumentData } from "firebase/firestore";
import type { Product } from "./types";

const productsRef = collection(db, "products");

export const getPaginatedProducts = async (pageSize: number, cursor: QueryDocumentSnapshot<DocumentData> | null) => {
    let q = query(productsRef, orderBy("createdAt", "desc"), limit(pageSize + 1));
    if (cursor) {
        q = query(productsRef, orderBy("createdAt", "desc"), startAfter(cursor), limit(pageSize + 1));
    }

    const snapshot = await getDocs(q);
    const docs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as Product[];

    const hasNext = docs.length > pageSize;
    const data = hasNext ? docs.slice(0, pageSize) : docs
    return {
        data,
        lastDoc: snapshot.docs.length ? snapshot.docs[Math.min(pageSize - 1, docs.length - 1)] : null,
        hasNext
    }
}

export const getAllProducts = async () => {
    const snapshot = await getDocs(productsRef);
    return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })) as Product[];
}

export const addProduct = async (product: Omit<Product, "id">) => {
    try {
        return await addDoc(productsRef, product)
    } catch (error) {
        console.error("Error writing doc", error)
    }
}

export const updateProduct = async ({ id, updates }: { id: string, updates: Product }) => {
    const ref = doc(db, "products", id);
    return await updateDoc(ref, updates)
}

export const deleteProduct = async (id: string) => {
    const ref = doc(db, "products", id);
    return await deleteDoc(ref);
}