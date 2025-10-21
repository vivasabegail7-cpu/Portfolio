const input = document.getElementById('itemInput');
const list = document.getElementById('groceryList');
const addBtn = document.getElementById('addBtn');
const highlightBtn = document.getElementById('highlightBtn');
const removeBtn = document.getElementById('removeBtn');

addBtn.onclick = () => {
  const value = input.value.trim();
  if (value) {
    const li = document.createElement('li');
    li.textContent = value;
    list.appendChild(li);
    input.value = '';
  } else {
    alert("Please enter an item!");
  }
};

highlightBtn.onclick = () => {
  const items = list.querySelectorAll('li');
  items.forEach(li => {
    li.style.background = 'linear-gradient(145deg, #ff3333, #990000)';
  });
};

removeBtn.onclick = () => {
  list.innerHTML = '';
};
