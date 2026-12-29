
import 
  path,
{ dirname } 
  from "node:path";
import { fileURLToPath } from "node:url";
var __dirname = dirname(fileURLToPath(import.meta.url));

export default async function satisfyWaRequirements(config={}){
  console.log(config);
}
