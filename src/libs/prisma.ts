import { PrismaClient } from "../generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";

const adapter = new PrismaPg(
  new Pool({
    connectionString: Bun.env.DATABASE_URL!,
  }),
);

const prisma = new PrismaClient({ adapter });

export default prisma;
