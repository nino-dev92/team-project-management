import app from "./app.js";
import connectDB from "./config/db.js";
import logger from "./logger/logger.js";
import env from "./config/env.js";

const port = env.PORT ?? 5000;

const connect = async () => {
  try {
    await connectDB();
    app.listen(port, () => logger.info(`App is listening on port ${port}`));
  } catch (error: any) {
    logger.error(error);
    process.exit(1);
  }
};

connect();
