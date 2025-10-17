const Category = require('../models/categoryModel')
const baseURL = 'http://localhost:7000/download/'

const getAllCategories = async (req, res) => {
  try {
    const categories = await Category.findAll()
    const updated = categories.map(c => ({
      id: c.id,
      cName: c.cName,
      cImage: c.cImage ? `${baseURL}${c.cImage}` : ''
    }))
    res.status(200).send({ categories: updated, success: true })
  } catch (error) {
    res.status(500).send({ msg: "Server error" })
  }
}

async function createCategory(req, res) {
  try {
    const cImage = req.file ? req.file.filename : ''
    const newCategory = await Category.create({ ...req.body, cImage })
    res.status(200).send({ msg: "Category created successfully", success: true })
  } catch (error) {
    console.error(error)
    res.status(500).send({ msg: "Server error" })
  }
}

async function updateCategory(req, res) {
  const id = req.params.ID
  try {
    const cImage = req.file ? req.file.filename : req.body.cImage
    const [updated] = await Category.update({ ...req.body, cImage }, { where: { id } })
    if (updated) {
      res.status(200).send({ msg: "Category updated successfully", success: true })
    } else {
      res.status(404).send({ msg: "Category not found", success: false })
    }
  } catch (error) {
    res.status(500).send({ msg: "Server error" })
  }
}

async function deleteCategory(req, res) {
  const id = req.params.ID
  try {
    const deleted = await Category.destroy({ where: { id } })
    if (deleted) {
      res.status(200).send({ msg: "Category deleted successfully", success: true })
    } else {
      res.status(404).send({ msg: "Category not found", success: false })
    }
  } catch (error) {
    res.status(500).send({ msg: "Server error" })
  }
}

module.exports = {
  getAllCategories,
  createCategory,
  updateCategory,
  deleteCategory
}
