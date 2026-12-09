//Live character counter
    const textbox = document.getElementById('textbox');
    const charCount = document.getElementById('char-count');

    textbox.addEventListener('input', () => {
      charCount.textContent = textbox.value.length;
    });