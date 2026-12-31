import express from "express";
import logger from "./middleware/logger.js";
import { BadRequestError, NotFoundError, ConflictError } from "./errors.js";

const app = express();
const PORT = 3000;
const contacts = [
  { id: 1, name: "Alice", phone: "555-0101" },
  { id: 2, name: "Bob", phone: "555-0102" },
];
let nextId = 3;

app.use(express.json());
app.use(logger);

app.get("/contacts", (req, res) => {
    res.json(contacts);
});

app.get("/contacts/:id", (req, res) => {
    const id = Number(req.params.id);
    if (isNaN(id)) {
        throw new BadRequestError("ID format not correct for DB.");
    }
    const contact = contacts.find((c) => c.id === id);
    if (!contact) {
        throw new NotFoundError("Contact not found in DB.");
    }
    res.json(contact);
});

app.post("/contacts", (req, res) => {
    if (!req.body || !req.body.name || !req.body.phone) {
        throw new BadRequestError("Name and phone are required.");
    }
    const name = req.body.name;
    const phone = req.body.phone;
    if (typeof name !== "string" || name.trim() === "") {
        throw new BadRequestError("Name must be a non-empty string.");
    }
    if (typeof phone !== "string" || phone.trim() === "") {
        throw new BadRequestError("Phone must be a non-empty string.");
    }
    const duplicate = contacts.find((c) => c.name.toLocaleLowerCase().trim() === name.toLocaleLowerCase().trim());
    if (duplicate) {
        throw new ConflictError("Contact with this name already exists.");
    }
    const newContact = { id: nextId, name: name.trim(), phone: phone.trim() };
    contacts.push(newContact);
    nextId++;
    res.status(201).json(newContact);
});

app.put("/contacts/:id", (req, res) => {
    const id = Number(req.params.id);
    if (isNaN(id)) {
        throw new BadRequestError("ID format not correct for DB.");
    }
    const contactIndex = contacts.findIndex((c) => c.id === id);
    if (contactIndex === -1) {
        throw new NotFoundError("Contact not found in DB.");
    }
    if (!req.body || !req.body.name || !req.body.phone) {
        throw new BadRequestError("Name and phone are required.");
    }
    const name = req.body.name;
    const phone = req.body.phone;
    if (typeof name !== "string" || name.trim() === "") {
        throw new BadRequestError("Name must be a non-empty string.");
    }
    if (typeof phone !== "string" || phone.trim() === "") {
        throw new BadRequestError("Phone must be a non-empty string.");
    }
    const duplicate = contacts.find((c) => c.name.toLocaleLowerCase().trim() === name.toLocaleLowerCase().trim() && c.id !== id);
    if (duplicate) {
        throw new ConflictError("Contact with this name already exists.");
    }
    const updatedContact = { id: id, name: name.trim(), phone: phone.trim() };
    contacts[contactIndex] = updatedContact;
    res.status(200).json(updatedContact);
});

app.patch("/contacts/:id", (req, res) => {
    const id = Number(req.params.id);
    if (isNaN(id)) {
        throw new BadRequestError("ID format not correct for DB.");
    }
    const contactIndex = contacts.findIndex((c) => c.id === id);
    if (contactIndex === -1) {
        throw new NotFoundError("Contact not found in DB.");
    }
    if (!req.body || (req.body.name === undefined && req.body.phone === undefined)) {
        throw new BadRequestError("At least one of name or phone is required.");
    }
    const name = req.body.name;
    const phone = req.body.phone;
    if (name !== undefined) {
        if (typeof name !== "string" || name.trim() === "") {
            throw new BadRequestError("Name must be a non-empty string.");
        }
        const duplicate = contacts.find((c) => c.name.toLocaleLowerCase().trim() === name.toLocaleLowerCase().trim() && c.id !== id);
        if (duplicate) {
            throw new ConflictError("Contact with this name already exists.");
        }
    }
    if (phone !== undefined) {
        if (typeof phone !== "string" || phone.trim() === "") {
            throw new BadRequestError("Phone must be a non-empty string.");
        }
    }
    if (name !== undefined) {
        contacts[contactIndex].name = name.trim();
    }
    if (phone !== undefined) {
        contacts[contactIndex].phone = phone.trim();
    }
    res.status(200).json(contacts[contactIndex]);
});

app.delete("/contacts/:id", (req, res) => {
    const id = Number(req.params.id);
    if (isNaN(id)) {
        throw new BadRequestError("ID format not correct for DB.");
    }
    const contactIndex = contacts.findIndex((c) => c.id === id);
    if (contactIndex === -1) {
        throw new NotFoundError("Contact not found in DB.");
    }
    contacts.splice(contactIndex, 1);
    res.status(204).end();
});

app.use((err, req, res, next) => {
    const status = err.statusCode || 500;
    const message = status === 500 ? "Internal Server Error" : err.message;
    res.status(status).json({ error: message });
});

app.listen(PORT, () => {
    console.log("Server is running...");
});