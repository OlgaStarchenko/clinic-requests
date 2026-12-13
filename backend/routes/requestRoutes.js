const express = require("express");
const Request = require("../models/Request");

const router = express.Router();

// Создание новой заявки
router.post("/", async (req, res) => {
  try {
    const { name, phone, problem } = req.body;

    if (!name || !phone) {
      return res.status(400).json({
        message: "Имя и телефон обязательны",
      });
    }

    const newRequest = await Request.create({
      name,
      phone,
      problem,
    });

    res.status(201).json(newRequest);
  } catch (error) {
    res.status(500).json({
      message: "Ошибка при создании заявки",
    });
  }
});

module.exports = router;
