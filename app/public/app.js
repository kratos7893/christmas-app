// app.js
document.addEventListener('DOMContentLoaded', () => {
  const tbody = document.querySelector('#gifts-table tbody');
  const yearSpan = document.getElementById('year');
  yearSpan.textContent = new Date().getFullYear();

  fetch('/api/gifts')
    .then(r => {
      if (!r.ok) throw new Error('No se pudo obtener los datos');
      return r.json();
    })
    .then(data => {
      tbody.innerHTML = '';
      data.forEach(row => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td>${row.id}</td>
          <td>${escapeHtml(row.recipient)}</td>
          <td>${escapeHtml(row.gift_name)}</td>
          <td>${Number(row.price).toFixed(2)}</td>
          <td>${row.wrapped ? '✅ Envolvido' : '❌ Sin envolver'}</td>
          <td>${escapeHtml(row.note || '')}</td>
        `;
        tbody.appendChild(tr);
      });
    })
    .catch(err => {
      tbody.innerHTML = '<tr><td colspan="6">Error al cargar los datos.</td></tr>';
      console.error(err);
    });

  // small helper to avoid html injection
  function escapeHtml(s){
    return String(s || '').replace(/[&<>"'`]/g, c => ({
      '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;', '`':'&#x60;'
    })[c]);
  }

  // Sencillo efecto de nieve: crea pequeños elementos que caen
  createSnow(40);
});

function createSnow(count){
  const container = document.getElementById('snow');
  const w = window.innerWidth;
  for(let i=0;i<count;i++){
    const s = document.createElement('div');
    s.className = 'flake';
    const size = 6 + Math.random()*18;
    s.style.width = `${size}px`;
    s.style.height = `${size}px`;
    s.style.left = `${Math.random() * 100}%`;
    s.style.opacity = `${0.5 + Math.random()*0.8}`;
    s.style.transform = `translateY(${ -100 - (Math.random()*200)}px)`;
    s.style.animationDuration = `${5 + Math.random()*10}s`;
    s.style.animationDelay = `${Math.random()*5}s`;
    container.appendChild(s);
  }

  // estilos por JS (para evitar meter más archivos)
  const style = document.createElement('style');
  style.textContent = `
  .flake{
    position:fixed;
    top:-10%;
    z-index:1;
    background: white;
    border-radius:50%;
    filter: drop-shadow(0 1px 1px rgba(0,0,0,0.4));
    animation-name: fall;
    animation-timing-function: linear;
    pointer-events:none;
  }
  @keyframes fall {
    0% { transform: translateY(-10vh) translateX(0) rotate(0deg); }
    100% { transform: translateY(110vh) translateX(40px) rotate(360deg); }
  }`;
  document.head.appendChild(style);
}
