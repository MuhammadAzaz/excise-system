// models/payment.js
'use strict';

module.exports = (sequelize, DataTypes) => {
  const Payment = sequelize.define('Payment', {
    paymentid: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
      allowNull: false
    },
    methodid: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    requestid: {
      type: DataTypes.UUID,
      allowNull: false
    },
    serviceCharges: {
      type: DataTypes.DECIMAL(12, 2),
      allowNull: false
    },
    advanceAmount: {
      type: DataTypes.DECIMAL(12, 2),
      allowNull: false
    },
    remainingAmount: {
      type: DataTypes.DECIMAL(12, 2),
      allowNull: false
    }
  }, {
    tableName: 'payment',
    timestamps: true,
    createdAt: 'createdat',
    updatedAt: 'updatedat'
  });

  return Payment;
};