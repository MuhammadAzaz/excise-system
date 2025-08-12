// models/registration.js
'use strict';

module.exports = (sequelize, DataTypes) => {
  const Registration = sequelize.define('Registration', {
    registrationid: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
      allowNull: false
    },
    requestid: {
      type: DataTypes.UUID,
      allowNull: false
    },
    personid: {
      type: DataTypes.UUID,
      allowNull: false
    },
    cniccopy: {
      type: DataTypes.TINYINT,
      allowNull: false,
      defaultValue: 0
    },
    showroominvoice: {
      type: DataTypes.TINYINT,
      allowNull: false,
      defaultValue: 0
    },
    companyletter: {
      type: DataTypes.TINYINT,
      allowNull: false,
      defaultValue: 0
    },
    comments: {
      type: DataTypes.TEXT,
      allowNull: true
    }
  }, {
    tableName: 'registration',
    timestamps: true,
    createdAt: 'createdat',
    updatedAt: 'updatedat'
  });

  return Registration;
};