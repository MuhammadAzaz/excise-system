// models/deliverylog.js
'use strict';

module.exports = (sequelize, DataTypes) => {
  const DeliveryLog = sequelize.define('DeliveryLog', {
    logid: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
      allowNull: false
    },
    requestid: {
      type: DataTypes.UUID,
      allowNull: false
    },
    deliverytype: {
      type: DataTypes.ENUM('token', 'registration_file'),
      allowNull: false
    },
    deliveredto: {
      type: DataTypes.STRING(100),
      allowNull: false
    },
    deliveredcnic: {
      type: DataTypes.STRING(15),
      allowNull: false
    },
    relation: {
      type: DataTypes.STRING(50),
      allowNull: true
    },
    authorizedby: {
      type: DataTypes.UUID,
      allowNull: true
    },
    receivedby: {
      type: DataTypes.UUID,
      allowNull: true
    },
    remarks: {
      type: DataTypes.TEXT,
      allowNull: true
    }
  }, {
    tableName: 'deliverylog',
    timestamps: true,
    createdAt: 'createdat',
    updatedAt: 'updatedat'
  });

  return DeliveryLog;
};