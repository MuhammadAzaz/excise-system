'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('payment', {
      paymentid: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true,
        allowNull: false
      },
      methodid: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: 'paymentmethod',
          key: 'methodid'
        },
        onUpdate: 'CASCADE',
        onDelete: 'RESTRICT'
      },
      requestid: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: 'request',
          key: 'requestid'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      serviceCharges: {
        type: Sequelize.DECIMAL(12, 2),
        allowNull: false
      },
      advanceAmount: {
        type: Sequelize.DECIMAL(12, 2),
        allowNull: false
      },
      remainingAmount: {
        type: Sequelize.DECIMAL(12, 2),
        allowNull: false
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
    await queryInterface.dropTable('payment');
  }
};