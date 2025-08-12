// models/agent.js
'use strict';

module.exports = (sequelize, DataTypes) => {
  const Agent = sequelize.define('Agent', {
    agentid: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
      allowNull: false
    },
    userid: {
      type: DataTypes.UUID,
      allowNull: false
    },
    serviceid: {
      type: DataTypes.UUID,
      allowNull: false
    },
    fee: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true
    }
  }, {
    tableName: 'agent',
    timestamps: true,
    createdAt: 'createdat',
    updatedAt: 'updatedat'
  });

  return Agent;
};