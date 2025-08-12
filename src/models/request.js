// models/request.js
'use strict';

module.exports = (sequelize, DataTypes) => {
  const Request = sequelize.define('Request', {
    requestid: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
      allowNull: false
    },
    serviceid: {
      type: DataTypes.UUID,
      allowNull: false
    },
    motorid: {
      type: DataTypes.UUID,
      allowNull: false
    },
    progressstatus: {
      type: DataTypes.ENUM(
        'document received',
        'Handed to agent',
        'In process by agent',
        'Token issued',
        'Token Received',
        'Token Delivered',
        'Awaiting for file',
        'Completed'
      ),
      allowNull: false,
      defaultValue: 'document received'
    },
    fileurl: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    comments: {
      type: DataTypes.TEXT,
      allowNull: true
    }
  }, {
    tableName: 'request',
    timestamps: true,
    createdAt: 'createdat',
    updatedAt: 'updatedat'
  });

  return Request;
};