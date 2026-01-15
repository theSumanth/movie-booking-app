import path from "path";
import { fileURLToPath } from "url";
import dotenv, { type DotenvConfigOptions } from "dotenv";

const environment = process.env.NODE_ENV || "development";

const envFile =
  environment === "production"
    ? ".env.production"
    : environment === "development"
    ? ".env.development"
    : ".env";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const envPath = path.join(__dirname, "../../env", envFile);

dotenv.config({ path: envPath, debug: false });

const config = {
  NODE_ENV: environment,
  ENVPATH: envPath,
  PORT: process.env.PORT || 3000,
};

export default config;
