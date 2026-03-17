function vs() {
    const senhacorreta = "12345";
    const senhadigitada = document.getElementById("senha").value;
    const mensagem = document.getElementById("mensagem");

    if (senhadigitada === senhacorreta) {
      mensagem.textContent = "Acesso permitido";
      mensagem.style.color = "green";
      setTimeout(() => {
        window.location.href = "site.html"
      }, 1000);
    } else {
      mensagem.textContent = "Senha incorreta!";
      mensagem.style.color = "red";
    }
  }