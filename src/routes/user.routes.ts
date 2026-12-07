import { Router } from 'express';
import * as userController from '../controllers/user.controller';
import { validate } from '../middlewares/validate';
import {
  createUserSchema,
  updateUserSchema,
  userIdParamSchema,
} from '../schemas/user.schema';

export const userRoutes = Router();

userRoutes.get('/', userController.listUsers);
userRoutes.get(
  '/:id',
  validate({ params: userIdParamSchema }),
  userController.getUser,
);
userRoutes.post(
  '/',
  validate({ body: createUserSchema }),
  userController.createUser,
);
userRoutes.put(
  '/:id',
  validate({ params: userIdParamSchema, body: updateUserSchema }),
  userController.updateUser,
);
userRoutes.delete(
  '/:id',
  validate({ params: userIdParamSchema }),
  userController.deleteUser,
);
