let activities = [
  { title: 'Kids Football', age: 'children', desc: 'Fun football practice for kids' },
  { title: 'Family Yoga', age: 'families', desc: 'Relaxing yoga for all ages' },
  { title: 'Senior Walking Club', age: 'seniors', desc: 'Weekly guided walks' }
];

function renderActivities() {
  const list = document.getElementById('activityList');
  const filter = document.getElementById('ageFilter').value;
  list.innerHTML = '';

  activities
    .filter(activity => filter === 'all' || activity.age === filter)
    .forEach(activity => {
      const card = document.createElement('div');
      card.className = 'card';
      card.innerHTML = `
        <h3>${activity.title}</h3>
        <p>${activity.desc}</p>
        <small>Age group: ${activity.age}</small>
      `;
      list.appendChild(card);
    });
}

function addActivity() {
  const title = document.getElementById('titleInput').value;
  const age = document.getElementById('ageInput').value;
  const desc = document.getElementById('descInput').value;

  if (!title || !desc) {
    alert('Please fill in all fields');
    return;
  }

  activities.push({ title, age, desc });
  renderActivities();

  document.getElementById('titleInput').value = '';
  document.getElementById('descInput').value = '';
}

function showUserView() {
  document.getElementById('userView').classList.remove('hidden');
  document.getElementById('adminView').classList.add('hidden');
}

function showAdminView() {
  document.getElementById('adminView').classList.remove('hidden');
  document.getElementById('userView').classList.add('hidden');
}

renderActivities();
