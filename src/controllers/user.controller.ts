import type { Request, Response } from 'express';
import * as userService from '../services/user.service';
import type { CreateUserInput, UpdateUserInput } from '../schemas/user.schema';

export async function listUsers(_req: Request, res: Response): Promise<void> {
  const users = await userService.findAllUsers();
  res.json(users);
}

export async function getUser(
  req: Request<{ id: string }>,
  res: Response,
): Promise<void> {
  const user = await userService.findUserById(req.params.id);
  res.json(user);
}

export async function createUser(req: Request, res: Response): Promise<void> {
  const user = await userService.createUser(req.body as CreateUserInput);
  res.status(201).json(user);
}

export async function updateUser(
  req: Request<{ id: string }>,
  res: Response,
): Promise<void> {
  const user = await userService.updateUser(
    req.params.id,
    req.body as UpdateUserInput,
  );
  res.json(user);
}

export async function deleteUser(
  req: Request<{ id: string }>,
  res: Response,
): Promise<void> {
  await userService.deleteUser(req.params.id);
  res.status(204).send();
}
