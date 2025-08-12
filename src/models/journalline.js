// models/journalline.js
'use strict';

module.exports = (sequelize, DataTypes) => {
  const JournalLine = sequelize.define('JournalLine', {
    lineid: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
      allowNull: false
    },
    entryid: {
      type: DataTypes.UUID,
      allowNull: false
    },
    accountid: {
      type: DataTypes.UUID,
      allowNull: false
    },
    debit: {
      type: DataTypes.DECIMAL(14, 2),
      allowNull: true,
      defaultValue: 0
    },
    credit: {
      type: DataTypes.DECIMAL(14, 2),
      allowNull: true,
      defaultValue: 0
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true
    }
  }, {
    tableName: 'journalline',
    timestamps: true,
    createdAt: 'createdat',
    updatedAt: 'updatedat'
  });

  return JournalLine;
};