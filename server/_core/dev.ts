import { setupVite } from "./vite";
import { startServer } from "./index";

startServer(setupVite).catch(console.error);
