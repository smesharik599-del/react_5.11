import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const apiKey = process.env.TMDB_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: "Нет ключа" }, { status: 500 });
  }

  const url = new URL("https://api.themoviedb.org/3/search/movie");
  url.searchParams.set("query", req.nextUrl.searchParams.get("value") ?? "");
  url.searchParams.set("api_key", apiKey);
  url.searchParams.set("page", req.nextUrl.searchParams.get("page") ?? "1");

  const response = await fetch(url);
  if (!response.ok) {
    return NextResponse.json(
      { error: "TMDB error" },
      { status: response.status },
    );
  }
  return NextResponse.json(await response.json());
}
