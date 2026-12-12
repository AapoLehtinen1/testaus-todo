import { describe, it, expect } from 'vitest';

import { createTask } from '../public/taskStore.js';

import { createTask, updateTask } from '../public/taskStore.js';

import {
  createTask,
  updateTask,
  toggleTaskCompletion,
} from '../public/taskStore.js';

import {
  createTask,
  updateTask,
  toggleTaskCompletion,
  sortTasks,
} from '../public/taskStore.js';

import {
  createTask,
  updateTask,
  toggleTaskCompletion,
  sortTasks,
  escapeHtml,
} from '../public/taskStore.js';

import {
  createTask,
  updateTask,
  toggleTaskCompletion,
  sortTasks,
  escapeHtml,
  statusLabel,
} from '../public/taskStore.js';

import { beforeEach, vi } from 'vitest';

import {
  createTask,
  updateTask,
  toggleTaskCompletion,
  sortTasks,
  escapeHtml,
  statusLabel,
  loadTasks,
} from '../public/taskStore.js';

import {
  createTask,
  updateTask,
  toggleTaskCompletion,
  sortTasks,
  escapeHtml,
  statusLabel,
  loadTasks,
  saveTasks,
} from '../public/taskStore.js';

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

  it('luo tehtävän valmiiksi merkittynä', () => {
    const payload = {
      topic: 'Valmis tehtävä',
      priority: 'medium',
      status: 'done',
      description: 'Tämä tehtävä on jo tehty',
    };

    const now = 987654321;

    const task = createTask(payload, now);

    // Tarkistetaan, että tehtävä on merkitty valmiiksi
    expect(task.completed).toBe(true);

    // Tarkistetaan, että tehtävän tila on done
    expect(task.status).toBe('done');
  });
});

describe('updateTask', () => {
  it('päivittää tehtävän tiedot oikein', () => {
    // Alkuperäinen tehtävä
    const existingTask = {
      id: 't_123',
      topic: 'Vanha otsikko',
      priority: 'low',
      status: 'todo',
      description: 'Vanha kuvaus',
      completed: false,
      createdAt: 1000,
      updatedAt: 1000,
    };

    // Uudet tiedot
    const payload = {
      topic: 'Uusi otsikko',
      priority: 'high',
      status: 'in-progress',
      description: 'Uusi kuvaus',
    };

    const now = 2000;

    // Päivitetään tehtävä
    const updatedTask = updateTask(existingTask, payload, now);

    // Tarkistetaan päivitetyt tiedot
    expect(updatedTask.topic).toBe('Uusi otsikko');
    expect(updatedTask.priority).toBe('high');
    expect(updatedTask.status).toBe('in-progress');
    expect(updatedTask.description).toBe('Uusi kuvaus');

    // Tarkistetaan, että muut tärkeät tiedot säilyvät
    expect(updatedTask.id).toBe('t_123');
    expect(updatedTask.createdAt).toBe(1000);
    expect(updatedTask.updatedAt).toBe(now);
    expect(updatedTask.completed).toBe(false);

    // Tarkistetaan, ettei alkuperäinen tehtävä muuttunut
    expect(existingTask.topic).toBe('Vanha otsikko');
  });
});

describe('toggleTaskCompletion', () => {
  it('merkitsee keskeneräisen tehtävän valmiiksi', () => {
    const task = {
      id: 't_123',
      topic: 'Testitehtävä',
      priority: 'high',
      status: 'todo',
      description: 'Testikuvaus',
      completed: false,
      createdAt: 1000,
      updatedAt: 1000,
    };

    const now = 2000;

    // Vaihdetaan tehtävän tila
    const updatedTask = toggleTaskCompletion(task, now);

    // Tarkistetaan, että tehtävä on valmis
    expect(updatedTask.completed).toBe(true);
    expect(updatedTask.status).toBe('done');

    // Tarkistetaan päivitysaika
    expect(updatedTask.updatedAt).toBe(now);
  });
});

describe('sortTasks', () => {
  it('järjestää tehtävät valmistumisen ja prioriteetin mukaan', () => {
    const tasks = [
      {
        id: '1',
        priority: 'low',
        completed: false,
        createdAt: 1000,
      },
      {
        id: '2',
        priority: 'high',
        completed: true,
        createdAt: 3000,
      },
      {
        id: '3',
        priority: 'high',
        completed: false,
        createdAt: 2000,
      },
      {
        id: '4',
        priority: 'medium',
        completed: false,
        createdAt: 1500,
      },
    ];

    // Järjestetään tehtävät
    const sortedTasks = sortTasks(tasks);

    // Tarkistetaan järjestys
    expect(sortedTasks.map((task) => task.id)).toEqual(['3', '4', '1', '2']);

    // Tarkistetaan, ettei alkuperäinen taulukko muuttunut
    expect(tasks[0].id).toBe('1');
  });
});

describe('escapeHtml', () => {
  it('muuttaa HTML-erikoismerkit turvalliseen muotoon', () => {
    const text = '<script>alert("test")</script>';

    // Muutetaan HTML-merkit turvalliseen muotoon
    const result = escapeHtml(text);

    // Tarkistetaan, että merkit on muutettu
    expect(result).toBe('&lt;script&gt;alert(&quot;test&quot;)&lt;/script&gt;');
  });
});

describe('statusLabel', () => {
  it('palauttaa tehtävän tilan oikeana tekstinä', () => {
    // Testataan eri tehtävätilat
    expect(statusLabel('todo')).toBe('To do');
    expect(statusLabel('in-progress')).toBe('In progress');
    expect(statusLabel('blocked')).toBe('Blocked');
    expect(statusLabel('done')).toBe('Done');
  });

  it('palauttaa tuntemattoman tilan alkuperäisenä', () => {
    expect(statusLabel('unknown')).toBe('unknown');
  });
});

describe('loadTasks', () => {
  beforeEach(() => {
    // Tyhjennetään localStorage ennen jokaista testiä
    vi.stubGlobal('localStorage', {
      getItem: vi.fn(),
      setItem: vi.fn(),
    });
  });

  it('palauttaa tyhjän taulukon, jos tallennettuja tehtäviä ei ole', () => {
    localStorage.getItem.mockReturnValue(null);

    const tasks = loadTasks();

    expect(tasks).toEqual([]);
  });

  it('lataa tallennetut tehtävät oikein', () => {
    const savedTasks = [
      { id: '1', topic: 'Testitehtävä' },
      { id: '2', topic: 'Toinen tehtävä' },
    ];

    localStorage.getItem.mockReturnValue(JSON.stringify(savedTasks));

    const tasks = loadTasks();

    expect(tasks).toEqual(savedTasks);
  });
});

describe('saveTasks', () => {
  beforeEach(() => {
    // Jäljitetään localStorage testejä varten
    vi.stubGlobal('localStorage', {
      getItem: vi.fn(),
      setItem: vi.fn(),
    });
  });

  it('tallentaa tehtävät localStorageen', () => {
    const tasks = [
      { id: '1', topic: 'Testitehtävä' },
      { id: '2', topic: 'Toinen tehtävä' },
    ];

    // Tallennetaan tehtävät
    saveTasks(tasks);

    // Tarkistetaan, että setItem kutsuttiin oikeilla tiedoilla
    expect(localStorage.setItem).toHaveBeenCalledWith(
      'todo_tasks_v1',
      JSON.stringify(tasks),
    );
  });
});
