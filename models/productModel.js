const { DataTypes } = require('sequelize')
const sequelize = require('../config/db')
const Category = require('./categoryModel')
const Brand = require('./brandModel')

const Product = sequelize.define('Product', {
  pName: {
    type: DataTypes.STRING,
    allowNull: false
  },
  pDescription: {
    type: DataTypes.STRING
  },
  price: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  quantity: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  pImage: {
    type: DataTypes.STRING,
    allowNull: true
  },
  catID: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: { model: Category, key: 'id' }
  },
  brandID: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: { model: Brand, key: 'id' }
  }
})

Product.belongsTo(Category, { foreignKey: "catID" })
Category.hasMany(Product, { foreignKey: "catID" })

Product.belongsTo(Brand, { foreignKey: "brandID" })
Brand.hasMany(Product, { foreignKey: "brandID" })

module.exports = Product
