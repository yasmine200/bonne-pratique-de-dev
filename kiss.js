const tasks = [
    { id: 1, title: 'Mettre à jour le README', completed: false },
    { id: 2, title: 'Corriger le bug du formulaire', completed: true },
    { id: 3, title: 'Revoir les PRs en attente', completed: false },
    { id: 4, title: 'Nettoyer le CSS', completed: true }
  ];
  
  const tasksListEl = document.querySelector('#tasks-list');
  const emptyStateEl = document.querySelector('#empty-state');
  
  const filterAllBtn = document.querySelector('#filter-all-btn');
  const filterActiveBtn = document.querySelector('#filter-active-btn');
  const filterCompletedBtn = document.querySelector('#filter-completed-btn');
  
  let currentFilter = 'all';
  
  function getFilteredTasks() {
    if (currentFilter === 'active') {
      return tasks.filter(task => task.completed === false);
    }
  
    if (currentFilter === 'completed') {
      return tasks.filter(task => task.completed === true);
    }
  
    return tasks;
  }
  
  function getEmptyMessage() {
    if (currentFilter === 'active') {
      return 'Aucune tâche en cours.';
    }
  
    if (currentFilter === 'completed') {
      return 'Aucune tâche terminée.';
    }
  
    return 'Aucune tâche à afficher.';
  }
  
  function renderTasks() {
    const filteredTasks = getFilteredTasks();
  
    tasksListEl.innerHTML = '';
  
    if (filteredTasks.length === 0) {
      emptyStateEl.textContent = getEmptyMessage();
      emptyStateEl.style.display = 'block';
      return;
    } else {
      emptyStateEl.style.display = 'none';
    }
  
    filteredTasks.forEach(task => {
      const li = document.createElement('li');
      li.className = 'task-item';
  
      if (task.completed === true) {
        li.classList.add('task-completed');
      }
  
      const titleSpan = document.createElement('span');
      titleSpan.textContent = task.title;
  
      li.appendChild(titleSpan);
      tasksListEl.appendChild(li);
    });
  }
  
  function setFilter(filterName) {
    currentFilter = filterName;
    renderTasks();
  }
  
  filterAllBtn.addEventListener('click', function () {
    setFilter('all');
  });
  
  filterActiveBtn.addEventListener('click', function () {
    setFilter('active');
  });
  
  filterCompletedBtn.addEventListener('click', function () {
    setFilter('completed');
  });
  
  // affichage initial
  renderTasks();