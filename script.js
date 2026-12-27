
document.querySelectorAll('.mobile-toggle').forEach(btn=>btn.addEventListener('click',()=>document.querySelector('.navlinks').classList.toggle('open')));
document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());
document.querySelectorAll('form[data-whatsapp]').forEach(form=>form.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(form);const msg=`Hello CAFE and RESTAURANT!%0AName: ${encodeURIComponent(d.get('name'))}%0APhone: ${encodeURIComponent(d.get('phone'))}%0AMessage: ${encodeURIComponent(d.get('message'))}`;window.open('https://wa.me/919073534536?text='+msg,'_blank')}));
