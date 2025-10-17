const {Datatypes} = require('sequelize')
const sequelize = require('../config/db')
const bcrypt = require("bcryptjs");

const User = sequelize.define('User',{
    name: {
        type:Datatypes.STRING,
        allowNull:false
    },
    email: {
        type:Datatypes.STRING,
        allowNull:false,
        unique: true
    },
    mobile: {
        type:Datatypes.STRING,
        allowNull:false
    },
    password: {
        type:Datatypes.STRING,
        allowNull:false
    },
    role: {
        type:Datatypes.ENUM("Admin", "User"),
        defaultValue: "User"
    },

})

User.beforeCreate(async(user) => {
    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(user.password, salt);
})

module.exports = User;