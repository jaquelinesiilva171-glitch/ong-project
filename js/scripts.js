document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('cadastroForm');
  const msg = document.getElementById('msg');

  function maskCPF(v){
    return v.replace(/\D/g,'')
            .replace(/(\d{3})(\d)/,'$1.$2')
            .replace(/(\d{3})(\d)/,'$1.$2')
            .replace(/(\d{3})(\d{1,2})$/,'$1-$2')
            .slice(0,14);
  }
  function maskTel(v){
    v = v.replace(/\D/g,'');
    if(v.length <= 10) {
      return v.replace(/^(\d{2})(\d{4})(\d{0,4})/,'($1) $2-$3').trim();
    } else {
      return v.replace(/^(\d{2})(\d{1})(\d{4})(\d{0,4})/,'($1) $2 $3-$4').trim();
    }
  }
  function maskCEP(v){
    return v.replace(/\D/g,'').replace(/(\d{5})(\d)/,'$1-$2').slice(0,9);
  }

  const cpf = document.getElementById('cpf');
  const telefone = document.getElementById('telefone');
  const cep = document.getElementById('cep');

  if(cpf){
    cpf.addEventListener('input', (e)=>{ e.target.value = maskCPF(e.target.value); });
  }
  if(telefone){
    telefone.addEventListener('input', (e)=>{ e.target.value = maskTel(e.target.value); });
  }
  if(cep){
    cep.addEventListener('input', (e)=>{ e.target.value = maskCEP(e.target.value); });
  }

  if(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      if(!form.checkValidity()){
        const firstInvalid = form.querySelector(':invalid');
        firstInvalid.focus();
        msg.textContent = 'Por favor, corrija os campos destacados.';
        msg.style.color = 'crimson';
        return;
      }

      const data = new FormData(form);
      const obj = Object.fromEntries(data.entries());

      msg.textContent = 'Cadastro enviado com sucesso. Obrigado!';
      msg.style.color = 'green';
      form.reset();
    });
  }

  document.body.addEventListener('keydown', (e) => {
    if(e.key === 'Tab') document.documentElement.classList.add('user-is-tabbing');
  }, {once: true});
});
