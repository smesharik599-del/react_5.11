export async function FilmApi(
  page: number,
  value: string,
  setLoading: (Loading: boolean) => void,
) {
  try {
    setLoading(true);
    const response = await fetch(`/api/movies?page=${page}&value=${value}`);
    if (!response.ok) {
      return `Failed to fetch movies: ${response.status}`;
    }
    return response;
  } finally {
    setLoading(false);
  }
}

export async function GenreApi() {
  const genreResponse = await fetch(`/api/genres`);
  if (!genreResponse.ok) {
    return `Failed to fetch genres: ${genreResponse.status}`;
  }
  return genreResponse;
}
