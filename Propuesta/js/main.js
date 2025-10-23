document.addEventListener('DOMContentLoaded', () => {
  const screens = {
    welcome: document.getElementById('welcome'),
    game1: document.getElementById('game1'),
    game2: document.getElementById('game2'),
    game3: document.getElementById('game3'),
    preFinal: document.getElementById('pre-final'),
    final: document.getElementById('final')
  };

  const startBtn = document.getElementById('start-btn');
  const kirby = document.getElementById('kirby');
  const choices = document.querySelectorAll('#game2 .choice');
  const game2Msg = document.getElementById('game2-msg');
  const game2Next = document.getElementById('game2-next');
  const quizBtns = document.querySelectorAll('#game3 .quiz-btn');
  const game3Next = document.getElementById('game3-next');
  const goFinal = document.getElementById('go-final');
  const yesBtn = document.getElementById('yes-btn');
  const noBtn = document.getElementById('no-btn');

  const modal = document.getElementById('modal');
  const closeModal = document.getElementById('close-modal');
  const modalOk = document.getElementById('modal-ok');

  // Canvas confeti
  const confettiCanvas = document.getElementById('confetti-canvas');
  const ctx = confettiCanvas.getContext('2d');
  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = window.innerHeight;

  let confettiPieces = [];

  function ConfettiPiece(){
    this.x = Math.random()*window.innerWidth;
    this.y = Math.random()*window.innerHeight - window.innerHeight;
    this.size = Math.random()*8+4;
    this.speed = Math.random()*3+2;
    this.color = ['#ff4d6d','#ff9bb3','#ffffff','#FFD700'][Math.floor(Math.random()*4)];
    this.angle = Math.random()*2*Math.PI;
    this.rotateSpeed = Math.random()*0.1-0.05;
  }

  ConfettiPiece.prototype.update = function(){
    this.y += this.speed;
    this.angle += this.rotateSpeed;
    if(this.y > window.innerHeight) this.y = -10;
  }
  ConfettiPiece.prototype.draw = function(){
    ctx.fillStyle = this.color;
    ctx.save();
    ctx.translate(this.x,this.y);
    ctx.rotate(this.angle);
    ctx.fillRect(-this.size/2,-this.size/2,this.size,this.size);
    ctx.restore();
  }

  function createConfetti(num){
    confettiPieces = [];
    for(let i=0;i<num;i++) confettiPieces.push(new ConfettiPiece());
  }

  function renderConfetti(){
    ctx.clearRect(0,0,window.innerWidth,window.innerHeight);
    confettiPieces.forEach(c=>{
      c.update();
      c.draw();
    });
  }

  function startConfetti(duration=5000){
    createConfetti(150);
    let start = Date.now();
    function loop(){
      renderConfetti();
      if(Date.now()-start < duration){
        requestAnimationFrame(loop);
      }else{
        ctx.clearRect(0,0,window.innerWidth,window.innerHeight);
      }
    }
    loop();
  }

  // --- Funciones de navegación ---
  function showScreen(screen){
    Object.values(screens).forEach(s=>s.classList.remove('active'));
    screen.classList.add('active');
  }

  // Inicio
  startBtn.addEventListener('click', ()=> showScreen(screens.game1));

  // Mini juego 1: clic en Kirby
  kirby.addEventListener('click', ()=>{
    alert('¡Bien hecho, Nayelli! 💖 Sigamos...');
    showScreen(screens.game2);
  });

  // Mini juego 2: Elige tu camino
  choices.forEach(btn=>{
    btn.addEventListener('click', ()=>{
      game2Msg.textContent = btn.dataset.msg;
      game2Next.classList.remove('hidden');
    });
  });
  game2Next.addEventListener('click', ()=> showScreen(screens.game3));

  // Mini juego 3: Quiz (cada pregunta independiente)
  const quizState = {};
  quizBtns.forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const q = btn.dataset.q;
      quizState[q] = btn.textContent;
      btn.style.background = 'var(--rose)';
      btn.style.color = 'white';
      // solo deshabilitar botones de esa pregunta
      quizBtns.forEach(b=>{
        if(b.dataset.q === q) b.disabled = true;
      });
      // si todas las preguntas tienen respuesta, mostrar continuar
      const totalQuestions = new Set([...quizBtns].map(b=>b.dataset.q));
      const answered = Object.keys(quizState);
      if(answered.length === totalQuestions.size){
        game3Next.classList.remove('hidden');
      }
    });
  });
  game3Next.addEventListener('click', ()=> showScreen(screens.preFinal));

  // Pantalla previa a la propuesta
  goFinal.addEventListener('click', ()=> showScreen(screens.final));

  // Botón NO que huye
  function moveNoBtn(){
    const area = screens.final;
    const rect = area.getBoundingClientRect();
    const btnRect = noBtn.getBoundingClientRect();
    const maxX = rect.width - btnRect.width - 20;
    const maxY = rect.height - btnRect.height - 20;
    noBtn.style.position = 'relative';
    noBtn.style.left = Math.random()*maxX+'px';
    noBtn.style.top = Math.random()*maxY+'px';
  }
  noBtn.addEventListener('mouseenter', moveNoBtn);
  noBtn.addEventListener('click', e=>{ e.preventDefault(); moveNoBtn(); });

  // Botón Sí
  yesBtn.addEventListener('click', ()=>{
    startConfetti(5000);
    modal.classList.remove('hidden');
  });

  closeModal.addEventListener('click', ()=> modal.classList.add('hidden'));
  modalOk.addEventListener('click', ()=> modal.classList.add('hidden'));

  window.addEventListener('resize', ()=>{
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
  });
});
