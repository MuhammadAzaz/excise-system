'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('journalline', {
      lineid: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true,
        allowNull: false
      },
      entryid: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: 'journalentry',
          key: 'entryid'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      accountid: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: 'chartofaccount',
          key: 'accountid'
        },
        onUpdate: 'CASCADE',
        onDelete: 'RESTRICT'
      },
      debit: {
        type: Sequelize.DECIMAL(14, 2),
        allowNull: true,
        defaultValue: 0
      },
      credit: {
        type: Sequelize.DECIMAL(14, 2),
        allowNull: true,
        defaultValue: 0
      },
      description: {
        type: Sequelize.TEXT,
        allowNull: true
      },
      createdat: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      },
      updatedat: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP')
      }
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('journalline');
  }
};