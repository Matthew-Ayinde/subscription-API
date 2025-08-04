import { Router } from "express";

const subscriptionRouter = Router()

subscriptionRouter.get('/', (req, res) => res.send({title: "get subscriptions"}))
subscriptionRouter.get('/:id', (req, res) => res.send({title: 'get subscription'}))
subscriptionRouter.post('/', (req, res) => res.send({title: 'create subscription'}))
subscriptionRouter.put('/:id', (req, res) => res.send({title: 'update subscription'}))
subscriptionRouter.delete('/:id', (req, res) => res.send({title: 'delete subscription'}))
subscriptionRouter.get('/user/:id', (req, res) => res.send({title: 'get user subscription'}))
subscriptionRouter.put('/user/:id', (req, res) => res.send({title: 'cancel user subscription'}))
subscriptionRouter.get('/upcoming-renewals', (req, res) => res.send({title: "get upcoming renewals"}))


export default subscriptionRouter