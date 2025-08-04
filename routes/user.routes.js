import { Router } from "express";

const userRouter = Router()

userRouter.get('/', (req, res) => res.send({title: 'users route'}))
userRouter.get('/:id', (req, res) => res.send({title: 'get user'}))
userRouter.post('/', (req, res) => res.send({title: 'create user'}))
userRouter.put('/:id', (req, res) => res.send({title: 'update user'}))
userRouter.delete('/:id', (req, res) => res.send({title: 'delete user'}))


export default userRouter

