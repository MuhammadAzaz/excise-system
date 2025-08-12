// models/motordetail.js
'use strict';

module.exports = (sequelize, DataTypes) => {
  const MotorDetail = sequelize.define('MotorDetail', {
    motorid: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
      allowNull: false
    },
    engineNumber: {
      type: DataTypes.STRING(100),
      allowNull: false,
      unique: true
    },
    chasisNumber: {
      type: DataTypes.STRING(100),
      allowNull: false,
      unique: true
    },
    maker: {
      type: DataTypes.STRING(100),
      allowNull: false
    },
    model: {
      type: DataTypes.STRING(100),
      allowNull: false
    },
    year: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    purchaseDate: {
      type: DataTypes.DATE,
      allowNull: true
    },
    saleInvoiceNumber: {
      type: DataTypes.STRING(100),
      allowNull: true
    },
    showroomName: {
      type: DataTypes.STRING(100),
      allowNull: true
    },
    invoicePrice: {
      type: DataTypes.DECIMAL(12, 2),
      allowNull: true
    }
  }, {
    tableName: 'motordetails',
    timestamps: true,
    createdAt: 'createdat',
    updatedAt: 'updatedat'
  });

  return MotorDetail;
};