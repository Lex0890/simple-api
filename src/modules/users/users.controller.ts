import {
  UsersCreateError,
  UsersNotFoundError,
  UsersUpdateConflictError,
} from "./users.errors";
import {
  type UsersCreateInput,
  type UsersUpdateInput,
} from "../../generated/prisma/models";
import usersService from "./users.service";
import type { Context } from "elysia";

class UsersController {
  service = new usersService();

  getUsers = async ({ set }: { set: any }) => {
    try {
      const users = await this.service.getAll();
      return users;
    } catch (error) {
      if (error instanceof UsersNotFoundError) {
        set.status = 404;
        return { message: error.message };
      }
      console.log(error);
      set.status = 500;

      return { message: "Internal Server Error" };
    }
  };
  createUser = async ({ body, set }: { body: UsersCreateInput; set: any }) => {
    try {
      const newUser = await this.service.create(body);
      set.status = 201;
      return newUser;
    } catch (error) {
      if (error instanceof UsersCreateError) {
        set.status = 409;
        return { message: error.message };
      }
      set.status = 500;
      return { message: "Internal server Error" };
    }
  };
  updateUser = async ({
    body,
    params,
    set,
  }: {
    body: UsersUpdateInput;
    params: { id: string };
    set: any;
  }) => {
    try {
      const updatedUser = await this.service.update(params.id, body);
      set.status = 200;
      return updatedUser;
    } catch (error) {
      if (error instanceof UsersUpdateConflictError) {
        set.status = 409;
        return { message: error.message };
      }
      if (error instanceof UsersNotFoundError) {
        set.status = 404;
        return { message: error.message };
      }

      set.status = 500;
      return { message: "Internal Server Error" };
    }
  };
  deleteUser = async ({
    set,
    params: { id },
  }: {
    set: any;
    params: { id: string };
  }) => {
    try {
      const deletedUser = await this.service.delete(id);
      set.status = 200;
      return deletedUser;
    } catch (error) {
      if (error instanceof UsersNotFoundError) {
        set.status = 404;
        return { message: error.message };
      }
    }
    set.status = 500;
    return { message: "Internal Server Error" };
  };
}

export default new UsersController();
