import { Sequelize } from "sequelize";
import fs from "fs";
import path from "path";

const __dirname = path.resolve();

const rawConfig = fs.readFileSync(path.join(__dirname, "config/config.json"));
const configFile = JSON.parse(rawConfig);

const env = process.env.NODE_ENV || "development";
const config = configFile[env];

export const sequelize = new Sequelize(
  config.database,
  config.username,
  config.password,
  {
    host: config.host,
    dialect: config.dialect,
  }
);
