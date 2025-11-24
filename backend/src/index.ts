import app from "./app.ts";
import logger from "./utils/monitoring/logger.ts";
import fs from 'fs';
import path from 'path';

const port = process.env.PORT|| 5000;
app.get('/logs', (_, res) => {
  const logPath = path.join(process.cwd(), 'logs', 'app.log');
  if (!fs.existsSync(logPath)) return res.status(404).send('Logs not found');

  res.setHeader('Content-Type', 'text/plain');
  const readStream = fs.createReadStream(logPath);
  readStream.pipe(res);
});


app.listen(port, ()=>{
    logger.info("Server is running on Port: " + port)
})