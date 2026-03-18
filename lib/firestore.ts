import { 
  collection, 
  addDoc, 
  getDocs, 
  query, 
  orderBy, 
  serverTimestamp,
  Timestamp 
} from "firebase/firestore";
import { db } from "./firebase";

export interface VenueProposal {
  venueName: string;
  location: string;
  estimatedCostUSD: string;
  estimatedCostINR: string;
  whyItFits: string;
  highlights: string[];
  estimatedCost?: string; // Legacy field
}

export interface SearchRecord {
  id?: string;
  prompt: string;
  result: VenueProposal;
  createdAt: Timestamp;
}

const COLLECTION_NAME = "searches";

export async function saveSearch(prompt: string, result: VenueProposal) {
  try {
    const docRef = await addDoc(collection(db, COLLECTION_NAME), {
      prompt,
      result,
      createdAt: serverTimestamp(),
    });
    return docRef.id;
  } catch (error) {
    console.error("Error saving search:", error);
    throw error;
  }
}

export async function getSearchHistory(): Promise<SearchRecord[]> {
  try {
    const q = query(collection(db, COLLECTION_NAME), orderBy("createdAt", "desc"));
    const querySnapshot = await getDocs(q);
    
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    } as SearchRecord));
  } catch (error) {
    console.error("Error getting search history:", error);
    return [];
  }
}
