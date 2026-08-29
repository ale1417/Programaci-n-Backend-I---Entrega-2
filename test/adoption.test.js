import { expect } from "chai";
import request from "supertest";
import mongoose from "mongoose";
import dotenv from "dotenv";

import { UserModel } from "../src/models/User.model.js";
import { PetModel } from "../src/models/Pet.model.js";
import { AdoptionModel } from "../src/models/Adoption.model.js";

dotenv.config();

const requester = request("http://localhost:8080");

describe("Tests funcionales del router adoption", function () {
  this.timeout(20000);

  let testUser;
  let testPet;
  let adoptedPet;
  let createdAdoption;

  before(async () => {
    if (mongoose.connection.readyState === 0) {
      await mongoose.connect(process.env.MONGO_URL);
    }

    testUser = await UserModel.create({
      first_name: "Test",
      last_name: "User",
      email: `testuser-${Date.now()}@test.com`,
      age: 25,
      password: "testpassword",
      role: "user",
      pets: [],
    });

    testPet = await PetModel.create({
      name: "Test Pet",
      specie: "dog",
      birthDate: new Date(),
      adopted: false,
      owner: null,
    });

    adoptedPet = await PetModel.create({
      name: "Already Adopted Pet",
      specie: "cat",
      birthDate: new Date(),
      adopted: true,
      owner: testUser._id,
    });
  });

  after(async () => {
    await AdoptionModel.deleteMany({
      $or: [
        { owner: testUser?._id },
        { pet: testPet?._id },
        { pet: adoptedPet?._id },
      ],
    });

    await UserModel.deleteMany({
      email: { $regex: /^testuser-/ },
    });

    await PetModel.deleteMany({
      name: { $in: ["Test Pet", "Already Adopted Pet"] },
    });

    await mongoose.connection.close();
  });

  it("GET /api/adoptions debe devolver todas las adopciones", async () => {
    const response = await requester.get("/api/adoptions");

    expect(response.status).to.equal(200);
    expect(response.body).to.have.property("status", "success");
    expect(response.body.payload).to.be.an("array");
  });

  it("POST /api/adoptions/:uid/:pid debe crear una adopción correctamente", async () => {
    const response = await requester.post(
      `/api/adoptions/${testUser._id}/${testPet._id}`,
    );

    expect(response.status).to.equal(201);
    expect(response.body).to.have.property("status", "success");
    expect(response.body).to.have.property(
      "message",
      "Mascota adoptada correctamente",
    );
    expect(response.body.payload).to.have.property("_id");
    expect(response.body.payload.owner.toString()).to.equal(
      testUser._id.toString(),
    );
    expect(response.body.payload.pet.toString()).to.equal(
      testPet._id.toString(),
    );

    createdAdoption = response.body.payload;
  });

  it("GET /api/adoptions/:aid debe devolver una adopción por ID", async () => {
    const response = await requester.get(
      `/api/adoptions/${createdAdoption._id}`,
    );

    expect(response.status).to.equal(200);
    expect(response.body).to.have.property("status", "success");
    expect(response.body.payload).to.have.property("_id", createdAdoption._id);
  });

  it("GET /api/adoptions/:aid debe devolver error si el ID es inválido", async () => {
    const response = await requester.get("/api/adoptions/id-invalido");

    expect(response.status).to.equal(400);
    expect(response.body).to.have.property("status", "error");
    expect(response.body).to.have.property(
      "message",
      "ID de adopción inválido",
    );
  });

  it("GET /api/adoptions/:aid debe devolver error si la adopción no existe", async () => {
    const fakeId = new mongoose.Types.ObjectId();

    const response = await requester.get(`/api/adoptions/${fakeId}`);

    expect(response.status).to.equal(404);
    expect(response.body).to.have.property("status", "error");
    expect(response.body).to.have.property("message", "Adopción no encontrada");
  });

  it("POST /api/adoptions/:uid/:pid debe devolver error si los IDs son inválidos", async () => {
    const response = await requester.post("/api/adoptions/idUsuario/idMascota");

    expect(response.status).to.equal(400);
    expect(response.body).to.have.property("status", "error");
    expect(response.body).to.have.property(
      "message",
      "ID de usuario o mascota inválido",
    );
  });

  it("POST /api/adoptions/:uid/:pid debe devolver error si el usuario no existe", async () => {
    const fakeUserId = new mongoose.Types.ObjectId();

    const response = await requester.post(
      `/api/adoptions/${fakeUserId}/${adoptedPet._id}`,
    );

    expect(response.status).to.equal(404);
    expect(response.body).to.have.property("status", "error");
    expect(response.body).to.have.property("message", "Usuario no encontrado");
  });

  it("POST /api/adoptions/:uid/:pid debe devolver error si la mascota no existe", async () => {
    const fakePetId = new mongoose.Types.ObjectId();

    const response = await requester.post(
      `/api/adoptions/${testUser._id}/${fakePetId}`,
    );

    expect(response.status).to.equal(404);
    expect(response.body).to.have.property("status", "error");
    expect(response.body).to.have.property("message", "Mascota no encontrada");
  });

  it("POST /api/adoptions/:uid/:pid debe devolver error si la mascota ya fue adoptada", async () => {
    const response = await requester.post(
      `/api/adoptions/${testUser._id}/${adoptedPet._id}`,
    );

    expect(response.status).to.equal(400);
    expect(response.body).to.have.property("status", "error");
    expect(response.body).to.have.property(
      "message",
      "La mascota ya fue adoptada",
    );
  });
});
