'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('deliverylog', {
      logid: {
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
      deliverytype: {
        type: Sequelize.ENUM('token','registration_file'),
        allowNull: false
      },
      deliveredto: {
        type: Sequelize.STRING(100),
        allowNull: false
      },
      deliveredcnic: {
        type: Sequelize.STRING(15),
        allowNull: false
      },
      relation: {
        type: Sequelize.STRING(50),
        allowNull: true
      },
      authorizedby: {
        type: Sequelize.UUID,
        allowNull: true,
        references: {
          model: 'person',
          key: 'personid'
        },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL'
      },
      receivedby: {
        type: Sequelize.UUID,
        allowNull: true,
        references: {
          model: 'user',
          key: 'userid'
        },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL'
      },
      remarks: {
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
    await queryInterface.dropTable('deliverylog');
    await queryInterface.sequelize.query('DROP TYPE IF EXISTS "enum_deliverylog_deliverytype";');
  }
};