const ceremony = new Date('2026-12-18T17:30:00+02:00');
const countdownNote = document.getElementById('countdown-note');
const countdownFields = {
  days: document.getElementById('days'),
  hours: document.getElementById('hours'),
  minutes: document.getElementById('minutes'),
  seconds: document.getElementById('seconds'),
};

function updateCountdown() {
  const remaining = ceremony.getTime() - Date.now();
  if (remaining <= 0) {
    Object.values(countdownFields).forEach((field) => { field.textContent = '00'; });
    countdownNote.textContent = 'Today, our forever begins.';
    return;
  }
  const seconds = Math.floor(remaining / 1000);
  countdownFields.days.textContent = String(Math.floor(seconds / 86400)).padStart(2, '0');
  countdownFields.hours.textContent = String(Math.floor((seconds % 86400) / 3600)).padStart(2, '0');
  countdownFields.minutes.textContent = String(Math.floor((seconds % 3600) / 60)).padStart(2, '0');
  countdownFields.seconds.textContent = String(seconds % 60).padStart(2, '0');
}
updateCountdown();
window.setInterval(updateCountdown, 1000);

const portrait = document.getElementById('couple-portrait');
const portraitFallback = document.getElementById('couple-placeholder');
portrait.addEventListener('load', () => {
  portrait.classList.add('loaded');
  portraitFallback.hidden = true;
});
portrait.addEventListener('error', () => {
  portrait.hidden = true;
});
if (portrait.complete && portrait.naturalWidth > 0) {
  portrait.classList.add('loaded');
  portraitFallback.hidden = true;
}

const toast = document.getElementById('toast');
let toastTimeout;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  window.clearTimeout(toastTimeout);
  toastTimeout = window.setTimeout(() => toast.classList.remove('show'), 3000);
}

document.getElementById('download-ics').addEventListener('click', () => {
  const invite = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Mohamed and Hager//Katb Ketab//EN',
    'CALSCALE:GREGORIAN', 'BEGIN:VEVENT', 'UID:mohamed-hager-katbketab-20261218@invitation',
    'DTSTAMP:20261205T000000Z', 'DTSTART:20261218T153000Z', 'DTEND:20261218T170000Z',
    'SUMMARY:Mohamed & Hager — Katb Ketab',
    'DESCRIPTION:With Allah’s blessings, join us to celebrate the Katb Ketab ceremony of Mohamed and Hager.',
    'LOCATION:El Mosheer Tantawy Mosque, AlRawda Hall, Cairo, Egypt', 'END:VEVENT', 'END:VCALENDAR',
  ].join('\r\n');
  const blob = new Blob([invite], { type: 'text/calendar;charset=utf-8' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = 'mohamed-and-hager-18-december-2026.ics';
  document.body.append(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(link.href);
  showToast('Your calendar invitation is ready.');
});

document.getElementById('share-invitation').addEventListener('click', async () => {
  const shareData = { title: 'Mohamed & Hager — Katb Ketab', text: 'With Allah’s blessings, join us on December 18, 2026, as Mohamed and Hager begin forever.' };
  try {
    if (navigator.share) {
      await navigator.share({ ...shareData, url: window.location.href });
    } else if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(window.location.href);
      showToast('Invitation link copied to clipboard.');
    } else {
      showToast('Copy the invitation link from your browser address bar.');
    }
  } catch (error) {
    if (error?.name !== 'AbortError') showToast('The invitation could not be shared right now.');
  }
});
