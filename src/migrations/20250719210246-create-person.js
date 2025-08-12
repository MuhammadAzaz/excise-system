'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('person', {
      personid: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true,
        allowNull: false
      },
      cnic: {
        type: Sequelize.STRING(15),
        allowNull: false,
        unique: true
      },
      mobile: {
        type: Sequelize.STRING(15),
        allowNull: false,
        unique: true
      },
      firstname: {
        type: Sequelize.STRING(50),
        allowNull: false
      },
      lastname: {
        type: Sequelize.STRING(50),
        allowNull: false
      },
      city: {
        type: Sequelize.STRING(100),
        allowNull: true
      },
      fulladdress: {
        type: Sequelize.STRING(200),
        allowNull: true
      },
      postoffice: {
        type: Sequelize.STRING(100),
        allowNull: true
      },
      activestatus: {
        type: Sequelize.TINYINT,
        defaultValue: 1
      },
      persontype: {
        type: Sequelize.ENUM('customer', 'agent', 'admin'),
        allowNull: false,
        defaultValue: 'customer'
      },
      createdat: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      },
      updatedat: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP')
      }
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('person');
    
  }
};