'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('registration', {
      registrationid: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true,
        allowNull: false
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
      personid: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: 'person',
          key: 'personid'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      cniccopy: {
        type: Sequelize.TINYINT,
        allowNull: false,
        defaultValue: 0
      },
      showroominvoice: {
        type: Sequelize.TINYINT,
        allowNull: false,
        defaultValue: 0
      },
      companyletter: {
        type: Sequelize.TINYINT,
        allowNull: false,
        defaultValue: 0
      },
      comments: {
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
    await queryInterface.dropTable('registration');
  }
};