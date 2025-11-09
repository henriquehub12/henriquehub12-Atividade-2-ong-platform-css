// main.js - enhanced interactivity: hamburger menu, dropdowns, toasts, modals, masks and validation feedback
document.addEventListener('DOMContentLoaded', function(){
  // set years in footers
  var y = new Date().getFullYear();
  [document.getElementById('ano'),document.getElementById('ano2'),document.getElementById('ano3')].forEach(function(el){
    if(el) el.textContent = y;
  });

  // Masks (CPF, phone, CEP)
  function setMask(el, fn){
    if(!el) return;
    el.addEventListener('input', function(e){ var val = el.value; el.value = fn(val); });
  }
  function maskCPF(v){ return v.replace(/\D/g,'').replace(/(\d{3})(\d)/,'$1.$2').replace(/(\d{3})(\d)/,'$1.$2').replace(/(\d{3})(\d{1,2})$/,'$1-$2').slice(0,14); }
  function maskPhone(v){ v = v.replace(/\D/g,'').slice(0,11); if(v.length <= 10) return v.replace(/(\d{2})(\d{4})(\d{0,4})/,'($1) $2-$3').trim(); return v.replace(/(\d{2})(\d{5})(\d{0,4})/,'($1) $2-$3'); }
  function maskCEP(v){ return v.replace(/\D/g,'').replace(/(\d{5})(\d)/,'$1-$2').slice(0,9); }
  setMask(document.getElementById('cpf'), maskCPF);
  setMask(document.getElementById('telefone'), maskPhone);
  setMask(document.getElementById('cep'), maskCEP);

  // Form validation with visual states
  var form = document.getElementById('form-cadastro');
  if(form){
    var inputs = form.querySelectorAll('input,select,textarea');
    inputs.forEach(function(i){
      i.addEventListener('blur', function(e){
        if(i.checkValidity()) { i.removeAttribute('aria-invalid'); }
        else { i.setAttribute('aria-invalid','true'); }
      });
      i.addEventListener('input', function(e){
        if(i.checkValidity()) { i.removeAttribute('aria-invalid'); }
      });
    });

    form.addEventListener('submit', function(e){
      if(!form.checkValidity()){
        e.preventDefault();
        var first = form.querySelector(':invalid');
        if(first) { first.focus(); first.setAttribute('aria-invalid','true'); }
        showToast('Por favor corrija os campos inválidos antes de enviar.');
        return false;
      } else {
        e.preventDefault(); // demo mode
        showToast('Cadastro enviado (demo). Obrigado!');
        form.reset();
      }
    });
  }

  // Simple toast util
  var toastEl = document.createElement('div'); toastEl.className = 'toast'; document.body.appendChild(toastEl);
  function showToast(msg, ms){
    toastEl.textContent = msg; toastEl.classList.add('show');
    setTimeout(function(){ toastEl.classList.remove('show'); }, ms||3500);
  }

  // Hamburger / Mobile nav
  var hamburger = document.querySelector('.hamburger');
  var mobileNav = document.querySelector('.mobile-nav');
  if(hamburger && mobileNav){
    hamburger.addEventListener('click', function(){
      var open = mobileNav.getAttribute('data-open') === 'true';
      mobileNav.setAttribute('data-open', !open);
      mobileNav.style.display = open ? 'none' : 'block';
      // trap focus could be added here for accessibility
    });
  }

  // Dropdowns (desktop)
  document.querySelectorAll('.dropdown').forEach(function(dd){
    var button = dd.querySelector('a,button');
    button && button.addEventListener('click', function(e){
      e.preventDefault();
      dd.classList.toggle('open');
    });
  });

  // Modal openers
  document.querySelectorAll('[data-open-modal]').forEach(function(btn){
    btn.addEventListener('click', function(e){
      e.preventDefault();
      var id = btn.getAttribute('data-open-modal');
      var modal = document.getElementById(id);
      if(modal){ modal.parentElement.classList.add('open'); modal.querySelector('button[data-close-modal]')?.focus(); }
    });
  });
  // close modals
  document.querySelectorAll('[data-close-modal]').forEach(function(btn){
    btn.addEventListener('click', function(e){
      var modal = btn.closest('.modal-backdrop');
      if(modal) modal.classList.remove('open');
    });
  });

  // Accessibility: close dropdowns on outside click
  document.addEventListener('click', function(e){
    document.querySelectorAll('.dropdown.open').forEach(function(dd){
      if(!dd.contains(e.target)) dd.classList.remove('open');
    });
  });

});
