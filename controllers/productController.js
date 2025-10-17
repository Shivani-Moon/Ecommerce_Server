const Product = require('../models/productModel')
const Category = require('../models/categoryModel')
const Brand = require('../models/brandModel')
const { Op } = require('sequelize')
const baseURL = 'http://localhost:7000/download/'

const getAllProducts = async (req, res) => {
  try {
    const products = await Product.findAll({
      include: [
        { model: Category, attributes: ["cName"] },
        { model: Brand, attributes: ["bName"] },
      ],
    })
    const updated = products.map(p => ({
      ...p.dataValues,
      pImage: p.pImage ? `${baseURL}${p.pImage}` : ''
    }))
    res.status(200).send({ products: updated, success: true })
  } catch (error) {
    res.status(500).send({ msg: "Server error" })
  }
}

const createProduct = async (req, res) => {
  try {
    const pImage = req.file ? req.file.filename : ''
    const newProduct = await Product.create({ ...req.body, pImage })
    res.status(200).send({ msg: "Product created successfully", success: true })
  } catch (error) {
    console.error(error)
    res.status(500).send({ msg: "Server error" })
  }
}

const updateProduct = async (req, res) => {
  const id = req.params.ID
  try {
    const pImage = req.file ? req.file.filename : req.body.pImage
    const [updated] = await Product.update({ ...req.body, pImage }, { where: { id } })
    if (updated) {
      res.status(200).send({ msg: "Product updated successfully", success: true })
    } else {
      res.status(404).send({ msg: "Product not found", success: false })
    }
  } catch (error) {
    res.status(500).send({ msg: "Server error" })
  }
}

const deleteProduct = async (req, res) => {
  const id = req.params.ID
  try {
    const deleted = await Product.destroy({ where: { id } })
    if (deleted) {
      res.status(200).send({ msg: "Product deleted successfully", success: true })
    } else {
      res.status(404).send({ msg: "Product not found", success: false })
    }
  } catch (error) {
    res.status(500).send({ msg: "Server error" })
  }
}

module.exports = {
  getAllProducts,
  createProduct,
  updateProduct,
  deleteProduct
  
};

