import { PrismaClientKnownRequestError } from "@prisma/client/runtime/client";
import type {
  UsersCreateInput,
  UsersUpdateInput,
} from "../../generated/prisma/models";
import prisma from "../../libs/prisma";
import {
  UsersCreateError,
  UsersNotFoundError,
  UsersUpdateConflictError,
} from "./users.errors";

class UsersService {
  async getAll() {
    try {
      const users = await prisma.users.findMany();
      return users;
    } catch (error) {
      if (
        error instanceof PrismaClientKnownRequestError &&
        error.code === "P2025"
      ) {
        throw new UsersNotFoundError("Users not found");
      }
      throw error;
    }
  }
  async create(userData: UsersCreateInput) {
    try {
      const user = await prisma.users.create({
        data: userData,
      });
      return user;
    } catch (error) {
      if (
        error instanceof PrismaClientKnownRequestError &&
        error.code === "P2002"
      ) {
        throw new UsersCreateError("User already exists");
      }

      throw error;
    }
  }
  async update(id: string, body: UsersUpdateInput) {
    try {
      const user = await prisma.users.update({
        where: {
          id: id,
        },
        data: body,
      });
      return user;
    } catch (error) {
      if (
        error instanceof PrismaClientKnownRequestError &&
        error.code === "P2025"
      ) {
        throw new UsersNotFoundError("User not found");
      }

      if (
        error instanceof PrismaClientKnownRequestError &&
        error.code === "P2002"
      ) {
        throw new UsersUpdateConflictError("Email already in use");
      }

      throw error;
    }
  }
  async delete(id: string) {
    try {
      const user = await prisma.users.delete({
        where: {
          id: id,
        },
      });
      return user;
    } catch (error) {
      if (
        error instanceof PrismaClientKnownRequestError &&
        error.code === "P2025"
      ) {
        throw new UsersNotFoundError("User not found");
      }
      throw error;
    }
  }
}

export default UsersService;
