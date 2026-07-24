import { NextResponse } from "next/server";
import supabase from "../../../lib/supabaseClient";

const pdfParse = require("pdf-parse/lib/pdf-parse.js");

function chunkText(text: string, chunkSize: number = 500) {
  const chunks: string[] = [];

  for (let i = 0; i < text.length; i += chunkSize) {
    chunks.push(text.slice(i, i + chunkSize));
  }

  return chunks;
}

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File;

    if (!file) {
      return NextResponse.json(
        { error: "No file uploaded" },
        { status: 400 }
      );
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const parsedPdf = await pdfParse(buffer);
    const chunks = chunkText(parsedPdf.text);

    const rows = chunks.map((chunk, index) => ({
      filename: file.name,
      content: chunk,
      chunk_index: index,
    }));

    const { error } = await supabase
      .from("document_chunks")
      .insert(rows);

    if (error) {
      return NextResponse.json(
        { error: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json({
      message: "PDF text extracted, chunked, and saved successfully",
      filename: file.name,
      chunkCount: chunks.length,
      firstChunk: chunks[0],
    });
  } catch (err: any) {
    console.error("UPLOAD ERROR FULL:", err);

    return NextResponse.json(
      { error: err?.message || "Unknown upload error" },
      { status: 500 }
    );
  }
}