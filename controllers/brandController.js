const Brand = require('../models/brandModel')
const baseURL = 'http://localhost:7000/download/'

const getAllBrands = async (req, res) => {
  try {
    const brands = await Brand.findAll()
    const updatedBrands = brands.map((b) => ({
      id: b.id,
      bName: b.bName,
      bImage: b.bImage ? `${baseURL}${b.bImage}` : ''
    }))
    res.status(200).send({ brands: updatedBrands, success: true })
  } catch (error) {
    console.error(error)
    res.status(500).send({ msg: "Server error" })
  }
}

function getBrandById(req, res) {
  const ID = req.params.ID
  try {
    res.status(200).send({ msg: "Fetching brand by ID is not implemented in this version." })
  } catch (error) {
    res.status(500).send({ msg: "Server error" })
  }
}

async function createBrand(req, res) {
  try {
    const bImage = req.file ? req.file.filename : ''
    const newBrand = await Brand.create({ ...req.body, bImage })
    res.status(200).send({ msg: "Brand created successfully", success: true })
  } catch (error) {
    console.error(error)
    res.status(500).send({ msg: "Server error" })
  }
}

async function updateBrand(req, res) {
  const id = req.params.ID
  try {
    const bImage = req.file ? req.file.filename : req.body.bImage
    const [updated] = await Brand.update({ ...req.body, bImage }, { where: { id } })
    if (updated) {
      res.status(200).send({ msg: "Brand updated successfully", success: true })
    } else {
      res.status(404).send({ msg: "Brand not found", success: false })
    }
  } catch (error) {
    console.error(error)
    res.status(500).send({ msg: "Server error" })
  }
}

async function deleteBrand(req, res) {
  const id = req.params.ID
  try {
    const deleted = await Brand.destroy({ where: { id } })
    if (deleted) {
      res.status(200).send({ msg: "Brand deleted successfully", success: true })
    } else {
      res.status(404).send({ msg: "Brand not found", success: false })
    }
  } catch (error) {
    console.error(error)
    res.status(500).send({ msg: "Server error" })
  }
}

module.exports = {
  getAllBrands,
  getBrandById,
  createBrand,
  updateBrand,
  deleteBrand,
}
