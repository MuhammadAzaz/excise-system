// models/index.js
'use strict';

const { Sequelize, DataTypes } = require('sequelize');
const sequelize = require('../util/database');

const db = {};

// 1) Load models
db.Person         = require('./person')(sequelize, DataTypes);
db.User           = require('./user')(sequelize, DataTypes);
db.Role           = require('./role')(sequelize, DataTypes);
db.UserRole       = require('./userrole')(sequelize, DataTypes);
db.Service        = require('./service')(sequelize, DataTypes);
db.Agent          = require('./agent')(sequelize, DataTypes);
db.AgentService   = require('./agentservice')(sequelize, DataTypes);
db.MotorDetail    = require('./motodetail')(sequelize, DataTypes);
db.Request        = require('./request')(sequelize, DataTypes);
db.Registration   = require('./registration')(sequelize, DataTypes);
db.Transfer       = require('./transfer')(sequelize, DataTypes);
db.PaymentMethod  = require('./paymentmethod')(sequelize, DataTypes);
db.Payment        = require('./payment')(sequelize, DataTypes);
db.JournalEntry   = require('./journalentry')(sequelize, DataTypes);
db.JournalLine    = require('./journalline')(sequelize, DataTypes);
db.AccountType    = require('./accounttype')(sequelize, DataTypes);
db.ChartOfAccount = require('./chartofaccount')(sequelize, DataTypes);
db.DeliveryLog    = require('./deliverylog')(sequelize, DataTypes);


// 2) Define associations

// Person ↔ User, Agent, Registration, Transfer
db.Person.hasOne(db.User,       { foreignKey: 'personid' });
db.User.belongsTo(db.Person,    { foreignKey: 'personid' });

db.Person.hasOne(db.Agent,      { foreignKey: 'userid', sourceKey: 'personid' });
db.Agent.belongsTo(db.Person,   { foreignKey: 'userid', targetKey: 'personid' });

db.Person.hasMany(db.Registration, { foreignKey: 'personid' });
db.Registration.belongsTo(db.Person, { foreignKey: 'personid' });

db.Person.hasMany(db.Transfer,  { foreignKey: 'buyerid', as: 'Purchases' });
db.Person.hasMany(db.Transfer,  { foreignKey: 'sellerid', as: 'Sales' });
db.Transfer.belongsTo(db.Person, { foreignKey: 'buyerid',  as: 'Buyer' });
db.Transfer.belongsTo(db.Person, { foreignKey: 'sellerid', as: 'Seller' });

// User ↔ UserRole ↔ Role
db.User.hasOne(db.UserRole,     { foreignKey: 'userid' });
db.UserRole.belongsTo(db.User,  { foreignKey: 'userid' });

db.Role.hasMany(db.UserRole,    { foreignKey: 'roleid' });
db.UserRole.belongsTo(db.Role,  { foreignKey: 'roleid' });

// Agent ↔ Service (M:N via AgentService)
db.Agent.belongsToMany(db.Service, {
  through: db.AgentService,
  foreignKey: 'agentid',
  otherKey: 'serviceid'
});
db.Service.belongsToMany(db.Agent, {
  through: db.AgentService,
  foreignKey: 'serviceid',
  otherKey: 'agentid'
});

// Service ↔ Request
db.Service.hasMany(db.Request,     { foreignKey: 'serviceid' });
db.Request.belongsTo(db.Service,   { foreignKey: 'serviceid' });

// MotorDetail ↔ Request
db.MotorDetail.hasMany(db.Request,   { foreignKey: 'motorid' });
db.Request.belongsTo(db.MotorDetail, { foreignKey: 'motorid' });

// Request ↔ Registration, Transfer, Payment, JournalEntry, DeliveryLog, StatusHistory
db.Request.hasOne(db.Registration,   { foreignKey: 'requestid' });
db.Registration.belongsTo(db.Request, { foreignKey: 'requestid' });

db.Request.hasOne(db.Transfer,       { foreignKey: 'requestid' });
db.Transfer.belongsTo(db.Request,    { foreignKey: 'requestid' });

db.Request.hasMany(db.Payment,      { foreignKey: 'requestid' });
db.Payment.belongsTo(db.Request,    { foreignKey: 'requestid' });

db.Request.hasMany(db.JournalEntry,   { foreignKey: 'requestid' });
db.JournalEntry.belongsTo(db.Request, { foreignKey: 'requestid' });

db.Request.hasMany(db.DeliveryLog,    { foreignKey: 'requestid' });
db.DeliveryLog.belongsTo(db.Request,  { foreignKey: 'requestid' });

// db.Request.hasMany(db.StatusHistory,  { foreignKey: 'requestid' });
// db.StatusHistory.belongsTo(db.Request,{ foreignKey: 'requestid' });

// PaymentMethod ↔ Payment
db.PaymentMethod.hasMany(db.Payment,  { foreignKey: 'methodid' });
db.Payment.belongsTo(db.PaymentMethod,{ foreignKey: 'methodid' });

// JournalEntry ↔ JournalLine
db.JournalEntry.hasMany(db.JournalLine, { foreignKey: 'entryid' });
db.JournalLine.belongsTo(db.JournalEntry, { foreignKey: 'entryid' });

// ChartOfAccountType ↔ ChartOfAccount
db.AccountType.hasMany(db.ChartOfAccount, { foreignKey: 'typeid' });
db.ChartOfAccount.belongsTo(db.AccountType, { foreignKey: 'typeid' });

// ChartOfAccount self-reference
db.ChartOfAccount.hasMany(db.ChartOfAccount, { as: 'Children', foreignKey: 'parentid' });
db.ChartOfAccount.belongsTo(db.ChartOfAccount, { as: 'Parent',  foreignKey: 'parentid' });

// ChartOfAccount ↔ JournalLine
db.ChartOfAccount.hasMany(db.JournalLine, { foreignKey: 'accountid' });
db.JournalLine.belongsTo(db.ChartOfAccount, { foreignKey: 'accountid' });

// Done
db.sequelize = sequelize;
db.Sequelize = Sequelize;

module.exports = db;