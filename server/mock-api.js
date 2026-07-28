import { randomUUID } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";
import { createServer } from "node:http";
import { fileURLToPath } from "node:url";

const PORT = Number(process.env.PORT) || 3001;
const DATABASE_PATH = fileURLToPath(new URL("./db.json", import.meta.url));

const corsHeaders = {
  "Access-Control-Allow-Headers": "Content-Type",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Origin": "*",
  "Content-Type": "application/json; charset=utf-8",
};

async function readDatabase() {
  return JSON.parse(await readFile(DATABASE_PATH, "utf8"));
}

async function writeDatabase(database) {
  await writeFile(DATABASE_PATH, `${JSON.stringify(database, null, 2)}\n`);
}

function send(response, status, data) {
  response.writeHead(status, corsHeaders);
  response.end(data === undefined ? "" : JSON.stringify(data));
}

async function readBody(request) {
  const chunks = [];
  for await (const chunk of request) chunks.push(chunk);
  if (chunks.length === 0) return {};
  return JSON.parse(Buffer.concat(chunks).toString("utf8"));
}

function validateMovie(movie) {
  return typeof movie.title === "string" && movie.title.trim().length > 0;
}

const server = createServer(async (request, response) => {
  if (request.method === "OPTIONS") {
    send(response, 204);
    return;
  }

  const url = new URL(request.url, `http://${request.headers.host}`);
  const route = url.pathname.split("/").filter(Boolean);

  if (route[0] !== "movies" || route.length > 2) {
    send(response, 404, { message: "Endpoint tidak ditemukan." });
    return;
  }

  try {
    const database = await readDatabase();
    const movieId = route[1];

    if (request.method === "GET" && !movieId) {
      send(response, 200, database.movies);
      return;
    }

    if (request.method === "GET" && movieId) {
      const movie = database.movies.find((item) => item.id === movieId);
      send(
        response,
        movie ? 200 : 404,
        movie || { message: "Film tidak ditemukan." },
      );
      return;
    }

    if (request.method === "POST" && !movieId) {
      const body = await readBody(request);
      if (!validateMovie(body)) {
        send(response, 400, { message: "Judul film wajib diisi." });
        return;
      }

      const movie = { ...body, id: randomUUID() };
      database.movies.unshift(movie);
      await writeDatabase(database);
      send(response, 201, movie);
      return;
    }

    const movieIndex = database.movies.findIndex((item) => item.id === movieId);
    if (movieIndex === -1) {
      send(response, 404, { message: "Film tidak ditemukan." });
      return;
    }

    if (request.method === "PUT") {
      const body = await readBody(request);
      if (!validateMovie(body)) {
        send(response, 400, { message: "Judul film wajib diisi." });
        return;
      }

      const movie = { ...body, id: movieId };
      database.movies[movieIndex] = movie;
      await writeDatabase(database);
      send(response, 200, movie);
      return;
    }

    if (request.method === "DELETE") {
      const [deletedMovie] = database.movies.splice(movieIndex, 1);
      await writeDatabase(database);
      send(response, 200, deletedMovie);
      return;
    }

    send(response, 405, { message: "Metode tidak didukung." });
  } catch (error) {
    const message =
      error instanceof SyntaxError
        ? "Format JSON tidak valid."
        : "Mock API mengalami kesalahan.";
    send(response, 500, { message });
  }
});

server.listen(PORT, () => {
  console.log(`CHILL Mock API berjalan di http://localhost:${PORT}`);
});
