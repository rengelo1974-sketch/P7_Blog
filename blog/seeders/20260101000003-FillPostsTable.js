'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    const now = new Date();
    await queryInterface.bulkInsert('Posts', [
      {
        title: 'Primer Post',
        body: 'Esta práctica implementa un Blog.',
        createdAt: now,
        updatedAt: now
      },
      {
        title: 'Segundo Post',
        body: 'Todo el mundo puede crear posts.',
        createdAt: now,
        updatedAt: now
      },
      {
        title: 'Tercer Post',
        body: 'Cada post puede tener una imagen adjunta.',
        createdAt: now,
        updatedAt: now
      }
    ]);
  },
  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete('Posts', null, {});
  }
};
