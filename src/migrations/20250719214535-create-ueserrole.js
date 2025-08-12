// migrations/YYYYMMDDHHMMSS-create-userrole.js
'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('userrole', {
      userroleid: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true,
        allowNull: false
      },
      userid: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: 'user',
          key: 'userid'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      roleid: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: 'role',
          key: 'roleid'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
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
    await queryInterface.dropTable('userrole');
  }
};