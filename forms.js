const form = document.querySelector('form');

form.addEventListener('submit', async (e) => {
  e.preventDefault(); // Impede o redirecionamento da página

  const formData = new FormData(form);
  const object = Object.fromEntries(formData);
  const json = JSON.stringify(object);

  try {
    await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: json
    });

    // Se o envio ocorrer, apenas limpa os campos
    form.reset(); 
    
  } catch (error) {
    console.log("Erro ao enviar:", error);
  }
});