// migrations/YYYYMMDDHHMMSS-create-request.js
'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('request', {
      requestid: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true,
        allowNull: false
      },
      serviceid: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: 'service',
          key: 'serviceid'
        },
        onUpdate: 'CASCADE',
        onDelete: 'RESTRICT'
      },
      motorid: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: 'motordetails',
          key: 'motorid'
        },
        onUpdate: 'CASCADE',
        onDelete: 'RESTRICT'
      },
      progressstatus: {
        type: Sequelize.ENUM(
          'document received',
          'Handed to agent',
          'In process by agent',
          'Token issued',
          'Token Received',
          'Token Delivered',
          'Awaiting for file',
          'Completed'
        ),
        allowNull: false,
        defaultValue: 'document received'
      },
      fileurl: {
        type: Sequelize.TEXT,
        allowNull: true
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
    await queryInterface.dropTable('request');
  }
};