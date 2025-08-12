// models/journalentry.js
'use strict';

module.exports = (sequelize, DataTypes) => {
  const JournalEntry = sequelize.define('JournalEntry', {
    entryid: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
      allowNull: false
    },
    date: {
      type: DataTypes.DATE,
      allowNull: false
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    requestid: {
      type: DataTypes.UUID,
      allowNull: true
    },
    sourceType: {
      type: DataTypes.STRING(50),
      allowNull: true
    }
  }, {
    tableName: 'journalentry',
    timestamps: true,
    createdAt: 'createdat',
    updatedAt: 'updatedat'
  });

  return JournalEntry;
};