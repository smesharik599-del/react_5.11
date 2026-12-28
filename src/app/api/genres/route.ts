import { NextResponse } from "next/server";

export async function GET() {
  const apiKey = process.env.TMDB_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: "Нет ключа" }, { status: 500 });
  }

  const url = new URL("https://api.themoviedb.org/3/genre/movie/list");
  url.searchParams.set("api_key", apiKey);

  const response = await fetch(url);
  if (!response.ok) {
    return NextResponse.json(
      { error: "TMDB error" },
      { status: response.status },
    );
  }
  return NextResponse.json(await response.json());
}
