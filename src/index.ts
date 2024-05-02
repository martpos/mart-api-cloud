import app from "./app";
import { config as env } from "dotenv";

env();

const PORT = process.env.PORT || 1313;

app.listen(PORT, () => {
  console.log(`server listening on port ${PORT}`);
});
