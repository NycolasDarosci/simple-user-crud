import type { User } from '@prisma/client';
import { prisma } from '../lib/prisma';
import { AppError } from '../middlewares/error-handler';
import type { CreateUserInput, UpdateUserInput } from '../schemas/user.schema';

export async function findAllUsers(): Promise<User[]> {
  return prisma.user.findMany({
    orderBy: { createdAt: 'desc' },
  });
}

export async function findUserById(id: string): Promise<User> {
  const user = await prisma.user.findUnique({ where: { id } });

  if (!user) {
    throw new AppError(404, 'User not found');
  }

  return user;
}

export async function createUser(data: CreateUserInput): Promise<User> {
  return prisma.user.create({ data });
}

export async function updateUser(
  id: string,
  data: UpdateUserInput,
): Promise<User> {
  return prisma.user.update({
    where: { id },
    data,
  });
}

export async function deleteUser(id: string): Promise<void> {
  await prisma.user.delete({ where: { id } });
}
