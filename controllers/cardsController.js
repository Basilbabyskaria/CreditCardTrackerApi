import cardsModel from "../models/cardsModel.js";

const listAllCards = async (req, res) => {
  res.json({ message: "listing all cards" });
};
const getCradDetails = async (req, res) => {
  res.json({ message: "listing a single card" });
};

const addNewCard = async (req, res) => {
  res.json({ message: "Add new cards" });
};

const updateCard = async (req, res) => {
  res.json({ message: "updating  cards" });
};

const deleteCard = async (req, res) => {
  res.json({ message: "delete  cards" });
};

export {listAllCards,getCradDetails,addNewCard,updateCard,deleteCard}