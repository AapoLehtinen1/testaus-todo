import { describe, it, expect } from 'vitest';
import { createTask } from '../public/taskStore.js';

describe('createTask', () => {
  it('luo uuden tehtävän oikeilla tiedoilla', () => {
    // Tehtävän lähtötiedot
    const payload = {
      topic: 'Testitehtävä',
      priority: 'high',
      status: 'todo',
      description: 'Tämä on testitehtävä',
    };

    // Käytetään kiinteää aikaleimaa testissä
    const now = 123456789;

    // Luodaan uusi tehtävä
    const task = createTask(payload, now);

    // Tarkistetaan tehtävän tiedot
    expect(task.topic).toBe('Testitehtävä');
    expect(task.priority).toBe('high');
    expect(task.status).toBe('todo');
    expect(task.description).toBe('Tämä on testitehtävä');

    // Tarkistetaan oletusarvot ja aikaleimat
    expect(task.completed).toBe(false);
    expect(task.createdAt).toBe(now);
    expect(task.updatedAt).toBe(now);

    // Tarkistetaan, että tehtävällä on tunniste
    expect(task.id).toBeDefined();
  });
});
