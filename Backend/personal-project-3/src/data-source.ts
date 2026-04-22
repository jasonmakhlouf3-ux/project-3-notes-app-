import "reflect-metadata";
import { DataSource } from "typeorm";
import { Note } from "./entity/Note";

export const AppDataSource = new DataSource({
  type: "postgres",
  host: "localhost",
  port: 5432,
  username: "postgres",
  password: "1234",
  database: "notesdb",
  synchronize: true,
  logging: false,
  entities: [Note],
});
