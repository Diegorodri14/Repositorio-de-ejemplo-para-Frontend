import app from "./app.js";
import { config } from "./config.js";
import { connectDatabase } from "./database.js";

async function main() {
  await connectDatabase();

  app.listen(config.port, () => {
    console.log(`Servidor backend en http://localhost:${config.port}`);
  });
}

main();
