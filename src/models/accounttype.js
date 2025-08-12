'use strict';

module.exports = (sequelize, DataTypes) => {
  const AccountType = sequelize.define('AccountType', {
    typeid: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    name: {
      type: DataTypes.STRING(50),
      allowNull: false
    },
    normalside: {
      type: DataTypes.ENUM('debit', 'credit'),
      allowNull: false
    }
  }, {
    tableName: 'accounttype',
    timestamps: true,
    createdAt: 'createdat',
    updatedAt: 'updatedat'
  });

  return AccountType;
};