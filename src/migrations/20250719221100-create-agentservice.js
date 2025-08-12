'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('agentservice', {
      agentid: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: 'agent',
          key: 'agentid'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      serviceid: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: 'service',
          key: 'serviceid'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      fee: {
        type: Sequelize.DECIMAL(10, 2),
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

    // Composite PK on (agentid, serviceid)
    await queryInterface.addConstraint('agentservice', {
      fields: ['agentid','serviceid'],
      type: 'primary key',
      name: 'PK_agentservice'
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('agentservice');
  }
};