'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('chartofaccount', {
      accountid: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true,
        allowNull: false
      },
      code: {
        type: Sequelize.STRING(20),
        allowNull: false,
        unique: true
      },
      name: {
        type: Sequelize.STRING(100),
        allowNull: false
      },
      typeid: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: 'accounttype',
          key: 'typeid'
        },
        onUpdate: 'CASCADE',
        onDelete: 'RESTRICT'
      },
      parentid: {
        type: Sequelize.UUID,
        allowNull: true,
        references: {
          model: 'chartofaccount',
          key: 'accountid'
        },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL'
      },
      activestatus: {
        type: Sequelize.TINYINT,
        allowNull: false,
        defaultValue: 1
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
    await queryInterface.dropTable('chartofaccount');
  }
};