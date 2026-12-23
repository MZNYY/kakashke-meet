const nameEl = document.getElementById('name');
const statusEl = document.getElementById('status');
const timerEl = document.getElementById('timer');
const muteButton = document.getElementById('mute');
const hangupButton = document.getElementById('hangup');

window.ryadomDesktop?.onCallState?.((state) => {
  if (!state) return;

  nameEl.textContent = state.name || 'Ожидание звонка';
  statusEl.textContent = state.status || '';
  timerEl.textContent = state.timer || '00:00';

  muteButton.disabled = !state.active;
  hangupButton.disabled = !state.active;

  muteButton.textContent = state.muted ? '🔇' : '🎙';
  muteButton.title = state.muted ? 'Включить микрофон' : 'Выключить микрофон';
});

muteButton.addEventListener('click', () => {
  window.ryadomDesktop?.sendCallAction?.('mute');
});

hangupButton.addEventListener('click', () => {
  window.ryadomDesktop?.sendCallAction?.('hangup');
});