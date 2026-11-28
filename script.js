 document.addEventListener('DOMContentLoaded', (event) => {
  const checkbox = document.getElementById('checkbox');
  const body = document.body;

  // Zkontroluj, jestli je režim již uložen v localStorage
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme) {
    body.classList.add(savedTheme);
    if (savedTheme === 'dark-mode') {
      checkbox.checked = true;
    }
  } else {
    // Pokud není režim uložený, nastav světelný režim
    body.classList.add('light-mode');
  }

  checkbox.addEventListener('change', () => {
    if (checkbox.checked) {
      body.classList.remove('light-mode');
      body.classList.add('dark-mode');
      localStorage.setItem('theme', 'dark-mode');  // Ulož režim do localStorage
    } else {
      body.classList.remove('dark-mode');
      body.classList.add('light-mode');
      localStorage.setItem('theme', 'light-mode');  // Ulož režim do localStorage
    }
  });
});document.addEventListener('DOMContentLoaded', (event) => {
	const checkbox = document.getElementById('checkbox');
	const body = document.body;

	checkbox.addEventListener('change', () => {
		if (checkbox.checked) {
			body.classList.remove('light-mode');
			body.classList.add('dark-mode');
		} else {
			body.classList.remove('dark-mode');
			body.classList.add('light-mode');
		}
	});
});



