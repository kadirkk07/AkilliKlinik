import http from "node:http";
import { readFile } from "node:fs/promises";
import { extname,resolve,sep } from "node:path";

const port = Number(process.env.PORT || 4173);
process.env.SITE_URL = "http://127.0.0.1:" + port + "/";
process.env.LOCAL_PREVIEW = "1";
await import("./build.js");
const dir = resolve("dist");
const types = { ".html":"text/html; charset=utf-8", ".css":"text/css", ".js":"text/javascript", ".svg":"image/svg+xml", ".jpg":"image/jpeg", ".webp":"image/webp", ".txt":"text/plain; charset=utf-8", ".xml":"application/xml" };
http.createServer(async (req,res) => {
  try {
    const url = new URL(req.url,process.env.SITE_URL);
    const route = decodeURIComponent(url.pathname);
    const relative = route.endsWith("/") ? route + "index.html" : route;
    const file = resolve(dir,"." + relative);
    if (!file.startsWith(dir + sep) || !types[extname(file)]) throw Error();
    const body = await readFile(file);
    res.writeHead(200, {"Content-Type":types[extname(file)]}).end(body);
  } catch {
    const page = req.url.startsWith("/en/") ? "en/404.html" : "404.html";
    res.writeHead(404,{"Content-Type":types[".html"]}).end(await readFile(resolve(dir,page)));
  }
}).listen(port,"127.0.0.1",()=>console.log(process.env.SITE_URL));
