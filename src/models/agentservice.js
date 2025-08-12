// models/agentservice.js
'use strict';

module.exports = (sequelize, DataTypes) => {
  const AgentService = sequelize.define('AgentService', {
    agentid: {
      type: DataTypes.UUID,
      allowNull: false,
      primaryKey: true
    },
    serviceid: {
      type: DataTypes.UUID,
      allowNull: false,
      primaryKey: true
    },
    fee: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true
    }
  }, {
    tableName: 'agentservice',
    timestamps: true,
    createdAt: 'createdat',
    updatedAt: 'updatedat'
  });

  return AgentService;
};