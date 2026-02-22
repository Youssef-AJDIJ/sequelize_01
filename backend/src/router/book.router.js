const router = require("express").Router();
const Model = require("../models");


// crear book
router.post("/book", async (req, res) => {
  const { title, description, disponible } = req.body;
  try {
    const newbook = await Model.Book.create({
      title: title,
      description: description,
      disponible: disponible,
    });

    res.status(201).json({ success: true, data: newbook });
  } catch (error) {
    res.json({ success: false, msg: error });
  }
});

// extraer book
router.get("/book", async (req, res) => {
  try {
    const getbooks = await Model.Book.findAll();
    if(!getbooks.length){
        return res.json({msg: "no hay data"})
    }
    res.status(201).json({ success: true, data: getbooks });
  } catch (error) {
    res.json({ success: false, msg: error });
  }
});

// modificar book


// eliminar book

module.exports = router;
