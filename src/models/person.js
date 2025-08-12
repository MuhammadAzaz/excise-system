'use strict';

module.exports = (sequelize, DataTypes) => {
  const Person = sequelize.define('Person', {
    personid: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    cnic: {
      type: DataTypes.STRING(15),
      allowNull: false,
      unique: true
    },
    mobile: {
      type: DataTypes.STRING(15),
      allowNull: false,
      unique: true
    },
    firstname: {
      type: DataTypes.STRING(50),
      allowNull: false
    },
    lastname: {
      type: DataTypes.STRING(50),
      allowNull: false
    },
    city: {
      type: DataTypes.STRING(100),
      allowNull: true
    },
    fulladdress: {
      type: DataTypes.STRING(200),
      allowNull: true
    },
    postoffice: {
      type: DataTypes.STRING(100),
      allowNull: true
    },
    activestatus: {
      type: DataTypes.TINYINT,
      allowNull: false,
      defaultValue: 1
    },
    persontype: {
      type: DataTypes.ENUM('customer', 'agent', 'admin'),
      allowNull: false,
      defaultValue: 'customer'
    }
  }, {
    tableName: 'person',
    timestamps: true,
    createdAt: 'createdat',
    updatedAt: 'updatedat'
  });

  return Person;
};