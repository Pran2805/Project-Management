import pino from "pino";
import path from "path";

const logFile = path.join(process.cwd(), "logs", "app.log");

const logger = pino(
  {
    level: process.env.LOG_LEVEL || "info",
  },
  pino.transport({
    targets: [
      {
        target: "pino/file", 
        options: { destination: logFile }
      },
      {
        target: "pino-pretty",
        options: { colorize: true, translateTime: "SYS:standard" },
      },
    ],
  })
);

export default logger;
