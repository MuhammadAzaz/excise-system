// models/transfer.js
'use strict';

module.exports = (sequelize, DataTypes) => {
  const Transfer = sequelize.define('Transfer', {
    transferid: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
      allowNull: false
    },
    requestid: {
      type: DataTypes.UUID,
      allowNull: false
    },
    buyerid: {
      type: DataTypes.UUID,
      allowNull: false
    },
    sellerid: {
      type: DataTypes.UUID,
      allowNull: false
    },
    buyercnic: {
      type: DataTypes.TINYINT,
      allowNull: false,
      defaultValue: 0
    },
    sellercnic: {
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
    attestedcnic: {
      type: DataTypes.TINYINT,
      allowNull: false,
      defaultValue: 0
    },
    comments: {
      type: DataTypes.TEXT,
      allowNull: true
    }
  }, {
    tableName: 'transfer',
    timestamps: true,
    createdAt: 'createdat',
    updatedAt: 'updatedat'
  });

  return Transfer;
};