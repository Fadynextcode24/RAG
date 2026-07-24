import { NextResponse } from "next/server";
import ai from "@/lib/gemini";

export async function GET() {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-flash-latest",
      contents: "hi",
    });

    return NextResponse.json({
      message: response.text,
    });
  } catch (error: any) {
    console.error(error);

    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}