import { Elysia, t } from "elysia";
import UsersController from "./users.controller";
import {
  UsersInputCreate,
  UsersPlain,
  UsersInputUpdate,
} from "../../generated/prismabox/Users";

const UsersRoutes = new Elysia({ prefix: "/users" })
  .get("/", UsersController.getUsers, {
    response: {
      200: t.Array(UsersPlain),
      404: t.Object({
        message: t.String(),
      }),
      500: t.Object({
        message: t.String(),
      }),
    },
  })
  .post("/", UsersController.createUser, {
    body: UsersInputCreate,
    response: {
      201: UsersPlain,
      409: t.Object({
        message: t.String(),
      }),
      500: t.Object({
        message: t.String(),
      }),
    },
  })
  .put("/:id", UsersController.updateUser, {
    body: UsersInputUpdate,
    response: {
      200: UsersPlain,
      404: t.Object({
        message: t.String(),
      }),
      409: t.Object({
        message: t.String(),
      }),
      500: t.Object({
        message: t.String(),
      }),
    },
    params: t.Object({
      id: t.String(),
    }),
  })
  .delete("/:id", UsersController.deleteUser, {
    response: {
      200: UsersPlain,
      404: t.Object({
        message: t.String(),
      }),
      500: t.Object({
        message: t.String(),
      }),
    },
  });

export default UsersRoutes;
