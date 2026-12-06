
document.addEventListener('DOMContentLoaded',()=>{
 const menu=document.querySelector('.menu'),nav=document.querySelector('header nav');
 if(menu&&nav) menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
 const form=document.querySelector('.contact-form');
 if(form) form.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(form);const subject=encodeURIComponent('Cooperation request - Iliya Tabkh Zagros');const body=encodeURIComponent(`Name: ${d.get('name')}\nPhone: ${d.get('phone')}\nEmail: ${d.get('email')||'-'}\nOrganization: ${d.get('org')||'-'}\n\nMessage:\n${d.get('message')}`);location.href=`mailto:iliyatabkh@gmail.com?subject=${subject}&body=${body}`;});
});
