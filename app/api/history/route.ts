import { NextResponse } from "next/server";
import { getSearchHistory } from "@/lib/firestore";

export async function GET() {
  try {
    const history = await getSearchHistory();
    return NextResponse.json(history);
  } catch (error) {
    console.error("History API Error:", error);
    return NextResponse.json({ error: "Failed to fetch history" }, { status: 500 });
  }
}
