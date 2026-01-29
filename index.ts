import { Elysia } from "elysia";
import UsersRoutes from "./src/modules/users/users.routes";

const app = new Elysia();
app.use(UsersRoutes);

app.listen(3000);

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`,
);
