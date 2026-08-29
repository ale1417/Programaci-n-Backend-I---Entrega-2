import { Router } from "express";
import mongoose from "mongoose";
import { AdoptionModel } from "../models/Adoption.model.js";
import { UserModel } from "../models/User.model.js";
import { PetModel } from "../models/Pet.model.js";

const router = Router();

router.get("/", async (req, res) => {
  try {
    const adoptions = await AdoptionModel.find()
      .populate("owner")
      .populate("pet")
      .lean();

    res.json({
      status: "success",
      payload: adoptions,
    });
  } catch (error) {
    console.error("Error al obtener adopciones:", error);

    res.status(500).json({
      status: "error",
      message: "Error al obtener adopciones",
      error: error.message,
    });
  }
});

router.get("/:aid", async (req, res) => {
  try {
    const { aid } = req.params;

    if (!mongoose.Types.ObjectId.isValid(aid)) {
      return res.status(400).json({
        status: "error",
        message: "ID de adopción inválido",
      });
    }

    const adoption = await AdoptionModel.findById(aid)
      .populate("owner")
      .populate("pet")
      .lean();

    if (!adoption) {
      return res.status(404).json({
        status: "error",
        message: "Adopción no encontrada",
      });
    }

    res.json({
      status: "success",
      payload: adoption,
    });
  } catch (error) {
    console.error("Error al obtener adopción:", error);

    res.status(500).json({
      status: "error",
      message: "Error al obtener adopción",
      error: error.message,
    });
  }
});

router.post("/:uid/:pid", async (req, res) => {
  try {
    const { uid, pid } = req.params;

    if (
      !mongoose.Types.ObjectId.isValid(uid) ||
      !mongoose.Types.ObjectId.isValid(pid)
    ) {
      return res.status(400).json({
        status: "error",
        message: "ID de usuario o mascota inválido",
      });
    }

    const user = await UserModel.findById(uid);
    const pet = await PetModel.findById(pid);

    if (!user) {
      return res.status(404).json({
        status: "error",
        message: "Usuario no encontrado",
      });
    }

    if (!pet) {
      return res.status(404).json({
        status: "error",
        message: "Mascota no encontrada",
      });
    }

    if (pet.adopted) {
      return res.status(400).json({
        status: "error",
        message: "La mascota ya fue adoptada",
      });
    }

    const adoption = await AdoptionModel.create({
      owner: user._id,
      pet: pet._id,
    });

    pet.adopted = true;
    pet.owner = user._id;
    await pet.save();

    user.pets.push(pet._id);
    await user.save();

    res.status(201).json({
      status: "success",
      message: "Mascota adoptada correctamente",
      payload: adoption,
    });
  } catch (error) {
    console.error("Error al adoptar mascota:", error);

    res.status(500).json({
      status: "error",
      message: "Error al adoptar mascota",
      error: error.message,
    });
  }
});

export default router;
