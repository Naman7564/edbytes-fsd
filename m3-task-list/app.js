const list = document.getElementById('list');
const message = document.getElementById('message');
let tasks = [];

try {
  const saved = JSON.parse(localStorage.getItem('practice-tasks') || '[]');
  if (Array.isArray(saved)) {
    tasks = saved.filter(x => typeof x === 'string');
  }
} catch {}

function save() {
  localStorage.setItem('practice-tasks', JSON.stringify(tasks));
}

function render() {
  list.replaceChildren();
  tasks.forEach((text, index) => {
    const row = document.createElement('li');
    const label = document.createElement('span');
    label.textContent = text;
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = 'Delete';
    button.onclick = () => {
      tasks.splice(index, 1);
      save();
      render();
      message.textContent = 'Task deleted.';
    };
    row.append(label, button);
    list.append(row);
  });
}

document.getElementById('form').onsubmit = e => {
  e.preventDefault();
  const input = document.getElementById('text');
  const text = input.value.trim();
  if (!text) {
    message.textContent = 'Please enter a non-blank task.';
    input.focus();
    return;
  }
  tasks.push(text);
  save();
  render();
  input.value = '';
  message.textContent = 'Task added.';
};

render();
