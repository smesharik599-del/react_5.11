"use client";

import MovieCard from "@/components/MovieCard/MovieCard";
import styles from "@/components/MovieCard/MovieCard.module.css";
import ErrorAlert from "@/components/Alert";
import { th } from "date-fns/locale";
import { randomUUID } from "crypto";
import { useMemo, useState, useEffect } from "react";
import Pagination from "@/components/pagination";
import Loading from "./loading";
import debounce from "lodash/debounce";
// import { apiKey } from "@/Api/config";
import { FilmApi, GenreApi } from "@/app/api/ApiGet";

type Movie = {
  id: number;
  title: string;
  overview: string;
  release_date: string;
  poster_path: string | null;
  vote_average: number;
  genre_ids: number[];
};

type Genre = {
  id: number;
  name: string;
};

type GenreListResponse = {
  genres: Genre[];
};

type MovieSearchResponse = {
  results: Movie[];
  total_pages: number; // добавили
  total_results: number;
};

type UpdMovie = Movie & {
  filmgenre: (string | undefined)[];
  posterURL: string;
};

// const delay = (ms: number) => {
//   return new Promise((resolve) => setTimeout(resolve, ms));
// };

export default function Home() {
  // delay(6000);
  // console.log(apiKey)
  // if (!apiKey) {
  //   throw new Error("Нет ключа");
  // }
  const [page, setPage] = useState(1);
  const pageLimit = 10;
  const offSet = (page - 1) * pageLimit;
  // const genresUrl = new URL("https://api.themoviedb.org/3/genre/movie/list");
  // genresUrl.searchParams.set("api_key", apiKey);

  // const moviesUrl = new URL("https://api.themoviedb.org/3/search/movie");
  // moviesUrl.searchParams.set("query", "return");
  // moviesUrl.searchParams.set("api_key", apiKey);

  // const fetchGenres = async function () {
  //   const genreResponse = await fetch(genresUrl);
  //   if (!genreResponse.ok) {
  //     return `Failed to fetch genres: ${genreResponse.status}`;
  //   }
  //   return genreResponse;
  // };

  // const fetchMovies = async function () {
  //   const response = await fetch(moviesUrl);
  //   if (!response.ok) {
  //     return `Failed to fetch movies: ${response.status}`;
  //   }
  //   return response;
  // };
  const [films, setFilms] = useState<MovieSearchResponse>({
    results: [],
    total_pages: 1,
    total_results: 0,
  });
  const [filmswihtall, setFilmswithall] = useState<UpdMovie[]>([]);
  // const [error, setError] = useState("")
  const [totalPages, setAllPages] = useState(1);
  const [value, setValue] = useState("");
  const [error, setError] = useState({
    moviesError: "",
    genresError: "",
    networkError: "",
  });
  const [filmssearch, setFilmsSearch] = useState("");
  const [isLoading, setLoading] = useState(false);
  const debounceSearch = useMemo(
    () =>
      debounce((tt: string) => {
        setFilmsSearch(tt);
      }, 500),
    [],
  );
  const onChange = (e: string) => {
    setValue(e);
    debounceSearch(e);
  };
  // Разбить на хуки и утилиты
  useEffect(() => {
    async function IDK() {
      const moviesResult = await FilmApi(page, filmssearch, setLoading);

      const genresResult = await GenreApi();
      let moviesData: MovieSearchResponse = {
        results: [],
        total_pages: 1,
        total_results: 0,
      };
      if (typeof moviesResult != "string") {
        moviesData = await moviesResult.json();
      } else {
        setError((prev) => ({ ...prev, moviesError: moviesResult }));
      }

      let genresData: GenreListResponse | undefined;
      if (typeof genresResult != "string") {
        genresData = await genresResult.json();
      } else {
        setError((prev) => ({ ...prev, genreError: genresResult }));
      }

      const filmsWithGenres = moviesData.results.map((film) => {
        const filmgenre = film.genre_ids.map((id) =>
          genresData
            ? genresData.genres.find((genre) => genre.id === id)?.name
            : "Нет жанров",
        );
        return { ...film, filmgenre };
      });

      const filmsWithPosters = filmsWithGenres.map((film) => {
        const posterURL = film.poster_path
          ? `https://image.tmdb.org/t/p/w500${film.poster_path}`
          : "";
        return { ...film, posterURL };
      });
      const totalItems = Array.from(filmsWithPosters, (film, i) => i + 1);
      const totalPages = Math.ceil(Math.max(...totalItems) / pageLimit);
      const pageItems = totalItems.slice(offSet, pageLimit * page);
      setFilms(moviesData);
      setFilmswithall(filmsWithPosters);
      setAllPages(moviesData.total_pages);
    }
    IDK();
  }, [page, filmssearch]);
  //     const moviesResult = await FilmApi(page);

  //     const genresResult = await GenreApi();

  //     let genresData: GenreListResponse | undefined;
  //     if (typeof genresResult != "string") {
  //       genresData = await genresResult.json();
  //     }

  //     let moviesData: MovieSearchResponse = { results: [] };
  //     if (typeof moviesResult != "string") {
  //       moviesData = await moviesResult.json();
  //     }

  // const filmsWithGenres = moviesData.results.map((film) => {
  //   const filmgenre = film.genre_ids.map((id) =>
  //     genresData
  //       ? genresData.genres.find((genre) => genre.id === id)?.name
  //       : "Нет жанров",
  //   );
  //   return { ...film, filmgenre };
  // });

  // const filmsWithPosters = filmsWithGenres.map((film) => {
  //   const posterURL = film.poster_path
  //     ? `https://image.tmdb.org/t/p/w500${film.poster_path}`
  //     : "";
  //   return { ...film, posterURL };
  // });
  // const totalItems = Array.from(filmsWithPosters,(film, i)=> i+1)
  // const totalPages = Math.ceil(Math.max(...totalItems)/pageLimit)
  // const pageItems = totalItems.slice(offSet, pageLimit*page)
  return isLoading ? (
    <Loading />
  ) : (
    <main>
      <h2>Все фильмы</h2>
      <p>
        Фильмы, которые я, скорее всего, не посмотрю. Их примерно{" "}
        {films.results.length}
      </p>
      <section>
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      </section>
      <section className={styles.movieList}>
        {error.networkError || error.moviesError || error.genresError ? (
          <ErrorAlert error={error} />
        ) : (
          filmswihtall.map((film) => <MovieCard key={film.id} film={film} />)
        )}
        <Pagination page={page} totalPages={totalPages} onChange={setPage} />
      </section>
    </main>
  );
}
