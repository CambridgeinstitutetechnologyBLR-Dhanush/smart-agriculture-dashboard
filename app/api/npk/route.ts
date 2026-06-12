import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function GET() {
  try {
    const filePath = path.join(process.cwd(), "npk_data.json");

    const raw = fs.readFileSync(filePath, "utf8");

    const data = JSON.parse(raw);

    return NextResponse.json(data);
  } catch {
    return NextResponse.json({
      nitrogen: 0,
      phosphorus: 0,
      potassium: 0,
    });
  }
}