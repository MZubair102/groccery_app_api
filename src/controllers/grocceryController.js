import {
  addGrocceryItemsServices,
  getGrocceryItemsServices,
  deleteGrocceryItemServices,
  updateGrocceryItemsServices,
} from "../models/groccerySevices.js";
import handleResponse from "../utils/utils.js";

export const addGrocceryItems = async (req, res, next) => {
  const newgrocceryitem = await addGrocceryItemsServices(req.body);
  handleResponse(res, 201, "groccery item created", newgrocceryitem);
}

export const getGrocceryItems = async (req, res, next) => {
  const grocceryitems = await getGrocceryItemsServices(req.params.id);
  handleResponse(res, 200, "All groccery items", grocceryitems);
}

export const deleteGrocceryItems = async (req, res, next) => {
  // log the incoming request
  // console.log("Incoming Params:", req.params);
  const id = req.params.itemid;
  // console.log(" ID to delete:", id);
  const grocceryitem = await deleteGrocceryItemServices(id);
  console.log("Deleted Item from DB:", grocceryitem);
  if (grocceryitem) {
    handleResponse(res, 200, "groccery item deleted", grocceryitem);
  } else {
    handleResponse(res, 404, "groccery item not found", grocceryitem);
  }
}

export const updateGrocceryItems = async (req, res, next) => {
  const { itemid } = req.params;
  const { name, quantity } = req.body;

  const grocceryitems = await updateGrocceryItemsServices(name, quantity, itemid);

  if (grocceryitems) {
    handleResponse(res, 200, "grocery item updated", grocceryitems);
  } else {
    handleResponse(res, 404, "grocery item not updated", null);
  }
};
