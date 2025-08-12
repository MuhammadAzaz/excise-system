// models/chartofaccount.js
'use strict';

module.exports = (sequelize, DataTypes) => {
  const ChartOfAccount = sequelize.define('ChartOfAccount', {
    accountid: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
      allowNull: false
    },
    code: {
      type: DataTypes.STRING(20),
      allowNull: false,
      unique: true
    },
    name: {
      type: DataTypes.STRING(100),
      allowNull: false
    },
    typeid: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    parentid: {
      type: DataTypes.UUID,
      allowNull: true
    },
    activestatus: {
      type: DataTypes.TINYINT,
      allowNull: false,
      defaultValue: 1
    }
  }, {
    tableName: 'chartofaccount',
    timestamps: true,
    createdAt: 'createdat',
    updatedAt: 'updatedat'
  });

  return ChartOfAccount;
};