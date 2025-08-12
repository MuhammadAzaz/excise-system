'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('motordetails', {
      motorid: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true,
        allowNull: false
      },
      engineNumber: {
        type: Sequelize.STRING(100),
        allowNull: false,
        unique: true
      },
      chasisNumber: {
        type: Sequelize.STRING(100),
        allowNull: false,
        unique: true
      },
      maker: {
        type: Sequelize.STRING(100),
        allowNull: false
      },
      model: {
        type: Sequelize.STRING(100),
        allowNull: false
      },
      year: {
        type: Sequelize.INTEGER,
        allowNull: false
      },
      purchaseDate: {
        type: Sequelize.DATE,
        allowNull: true
      },
      saleInvoiceNumber: {
        type: Sequelize.STRING(100),
        allowNull: true
      },
      showroomName: {
        type: Sequelize.STRING(100),
        allowNull: true
      },
      invoicePrice: {
        type: Sequelize.DECIMAL(12, 2),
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
    await queryInterface.dropTable('motordetails');
  }
};