const calcBtn = document.getElementById('calc-btn');
const resultArea = document.getElementById('result');
const modal = document.getElementById('modal');
const modalOk = document.getElementById('modal-ok');

calcBtn.addEventListener('click', () => {
  const habit = document.getElementById('habit-name').value.trim();
  const minutes = parseInt(document.getElementById('daily-min').value);

  if (!habit || !minutes || minutes < 1) {
    alert('습관 이름과 하루 투자 시간을 입력해주세요!');
    return;
  }

  const totalMinutes = 21 * minutes;
  const totalHours = (totalMinutes / 60).toFixed(1);

  const today = new Date();
  const endDate = new Date(today);
  endDate.setDate(today.getDate() + 21);
  const dateStr = `${endDate.getMonth() + 1}월 ${endDate.getDate()}일`;

  const messages = [
    `"${habit}" 습관, 딱 21일이면 됩니다. 총 ${totalHours}시간을 투자하면 평생 습관이 생깁니다! 🌟`,
    `오늘부터 ${dateStr}까지, ${totalHours}시간만 투자하면 "${habit}"이(가) 자연스러운 일상이 됩니다! 💪`,
    `${totalHours}시간의 투자로 "${habit}" 습관을 완성하세요. 작은 변화가 큰 차이를 만듭니다! ✨`
  ];
  const msg = messages[Math.floor(Math.random() * messages.length)];

  document.getElementById('result-name').textContent = `"${habit}" 21일 챌린지`;
  document.getElementById('r-hours').textContent = `${totalHours}시간`;
  document.getElementById('r-date').textContent = dateStr;
  document.getElementById('result-msg').textContent = msg;

  resultArea.style.display = 'block';
  resultArea.scrollIntoView({ behavior: 'smooth', block: 'center' });

  document.getElementById('modal-title').textContent = `${habit} 챌린지 시작!`;
  document.getElementById('modal-desc').textContent = `매일 ${minutes}분, 21일 동안 실천하면 ${dateStr}에 새로운 습관이 만들어집니다. 지금 시작할 준비가 되셨나요?`;
  modal.showModal();
});

modalOk.addEventListener('click', () => modal.close());
modal.addEventListener('click', (e) => { if (e.target === modal) modal.close(); });
