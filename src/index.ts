import Koa from "koa";
import { httpServerHandler } from "cloudflare:node";

const app = new Koa();

app.use(async (ctx) => {
  ctx.body = "Hello koa ssr";
});

app.listen(8080);

export default httpServerHandler({ port: 8080 });
