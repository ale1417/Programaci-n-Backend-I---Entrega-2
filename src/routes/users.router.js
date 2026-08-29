import { Router } from "express";
import { UserModel } from "../models/User.model.js";

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Users
 *   description: Gestión y consulta de usuarios
 */

/**
 * @swagger
 * /api/users:
 *   get:
 *     summary: Obtener todos los usuarios
 *     description: Devuelve todos los usuarios almacenados en MongoDB.
 *     tags: [Users]
 *     responses:
 *       200:
 *         description: Usuarios obtenidos correctamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 payload:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       _id:
 *                         type: string
 *                         example: 64f8a9c2e9b1a2c3d4e5f678
 *                       first_name:
 *                         type: string
 *                         example: Alejandro
 *                       last_name:
 *                         type: string
 *                         example: Pourcel
 *                       email:
 *                         type: string
 *                         example: usuario@test.com
 *                       age:
 *                         type: number
 *                         example: 22
 *                       role:
 *                         type: string
 *                         example: user
 *                       pets:
 *                         type: array
 *                         example: []
 *       500:
 *         description: Error interno del servidor
 */
router.get("/", async (req, res) => {
  try {
    const users = await UserModel.find().lean();

    res.json({
      status: "success",
      payload: users,
    });
  } catch (error) {
    console.error("Error al obtener usuarios:", error);

    res.status(500).json({
      status: "error",
      message: "Error al obtener usuarios",
      error: error.message,
    });
  }
});

export default router;
