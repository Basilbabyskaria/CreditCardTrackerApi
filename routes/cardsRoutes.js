import express from 'express'
const CardsRouter=express.Router()
import {listAllCards,getCradDetails,addNewCard,updateCard,deleteCard} from '../controllers/cardsController.js'

CardsRouter.route('/').get(listAllCards).post(addNewCard)
CardsRouter.route('/:id').get(getCradDetails).delete(deleteCard).put(updateCard)


export default CardsRouter