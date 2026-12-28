"use client";

interface Error {
  error: {
    moviesError: string;
    genresError: string;
    networkError: string;
  };
}
import { Alert } from "antd";
export default function ErrorAlert({ error }: Error) {
  return (
    <div>
      {error.moviesError ? (
        <Alert type="error" title={error.moviesError} />
      ) : null}
      {error.genresError ? (
        <Alert type="error" title={error.genresError} />
      ) : null}
      ;
      {error.networkError ? (
        <Alert type="error" title={error.networkError} />
      ) : null}
      ;
    </div>
  );
}
