'use strict';

module.exports = (sequelize, DataTypes) => {
  const User = sequelize.define('User', {
    userid: {
      // If you left this as INT AUTO_INCREMENT:
      // type: DataTypes.INTEGER,
      // autoIncrement: true,

      // If you switched to UUID:
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,

      primaryKey: true,
      allowNull: false
    },
    personid: {
      type: DataTypes.UUID,
      allowNull: false
    },
    username: {
      type: DataTypes.STRING(50),
      allowNull: false,
      unique: true
    },
    password: {
      type: DataTypes.STRING(100),
      allowNull: false
    },
    designation: {
      type: DataTypes.STRING(100),
      allowNull: true
    },
    activestatus: {
      type: DataTypes.TINYINT,
      allowNull: false,
      defaultValue: 1
    }
  }, {
    tableName: 'user',
    timestamps: true,
    createdAt: 'createdat',
    updatedAt: 'updatedat'
  });

  return User;
};