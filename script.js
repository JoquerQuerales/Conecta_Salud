document.addEventListener('DOMContentLoaded', () => {
  // 1. Navegación entre pantallas (General, Bienestar, Familia)
  const navButtons = document.querySelectorAll('.nav-btn');
  const screenViews = document.querySelectorAll('.screen-view');

  navButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-target');

      navButtons.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');

      screenViews.forEach((view) => {
        view.classList.remove('active');
      });
      const activeScreen = document.getElementById(`view-${target}`);
      if (activeScreen) {
        activeScreen.classList.add('active');
      }
    });
  });

  // Helper de Notificación Toast
  const toastEl = document.getElementById('toast-notification');
  let toastTimer = null;

  function showToast(message) {
    clearTimeout(toastTimer);
    toastEl.textContent = message;
    toastEl.classList.remove('hidden');
    toastTimer = setTimeout(() => {
      toastEl.classList.add('hidden');
    }, 3200);
  }

  // Helper Modal
  const modalBackdrop = document.getElementById('app-modal');
  const modalTitle = document.getElementById('modal-title');
  const modalBody = document.getElementById('modal-body');
  const closeModalBtn = document.getElementById('close-modal-btn');

  function openModal(title, htmlContent) {
    modalTitle.textContent = title;
    modalBody.innerHTML = htmlContent;
    modalBackdrop.classList.remove('hidden');
  }

  function closeModal() {
    modalBackdrop.classList.add('hidden');
  }

  closeModalBtn.addEventListener('click', closeModal);
  modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) closeModal();
  });

  // 2. Interacciones Pantalla 1: General con poco tiempo
  const micBtn = document.getElementById('mic-btn');
  const quickInput = document.getElementById('quick-appointment-input');
  const calendarList = document.getElementById('calendar-events-list');

  micBtn.addEventListener('click', () => {
    micBtn.classList.toggle('listening');
    if (micBtn.classList.contains('listening')) {
      showToast('Escuchando comando rápido... Di especialidad y hora.');
      setTimeout(() => {
        micBtn.classList.remove('listening');
        const val = quickInput.value.trim() || 'Citas odontólogo';
        const li = document.createElement('li');
        li.className = 'calendar-item';
        li.innerHTML = `
          <span class="cal-bullet"></span>
          <div class="cal-info">
            <span class="cal-event-name">${val}</span>
            <span class="cal-event-time">04:30 pm</span>
          </div>
        `;
        calendarList.appendChild(li);
        showToast(`"${val}" agregada rápidamente al calendario.`);
      }, 1400);
    }
  });

  const btnAceptarCita = document.getElementById('btn-aceptar-cita');
  const btnModificarCita = document.getElementById('btn-modificar-cita');
  const otorrinoTimeDisplay = document.getElementById('otorrino-time-display');
  const calOtorrinoTime = document.getElementById('cal-otorrino-time');

  btnAceptarCita.addEventListener('click', () => {
    btnAceptarCita.textContent = 'CONFIRMADA ✓';
    showToast('Cita con Otorrino confirmada en tu agenda.');
  });

  btnModificarCita.addEventListener('click', () => {
    openModal(
      'Modificar Cita Otorrino',
      `
      <p>Selecciona un nuevo horario rápido para tu cita de hoy:</p>
      <select id="new-time-select" class="modal-input">
        <option value="11:00 am">11:00 am (Actual)</option>
        <option value="01:30 pm">01:30 pm</option>
        <option value="03:00 pm">03:00 pm</option>
        <option value="05:15 pm">05:15 pm</option>
      </select>
      <button type="button" id="save-new-time" class="btn btn-accent" style="width:100%;">GUARDAR HORARIO</button>
      `
    );

    document.getElementById('save-new-time').addEventListener('click', () => {
      const selectedTime = document.getElementById('new-time-select').value;
      otorrinoTimeDisplay.innerHTML = `- Su cita es a las <strong>${selectedTime}</strong>`;
      calOtorrinoTime.textContent = selectedTime;
      btnAceptarCita.textContent = 'ACEPTAR';
      closeModal();
      showToast(`Horario actualizado a las ${selectedTime}.`);
    });
  });

  const btnIaSalud = document.getElementById('btn-ia-salud');
  btnIaSalud.addEventListener('click', () => {
    openModal(
      'IA SALUD — Asistente Express',
      `
      <p>Hola Jaime, veo que tienes poco tiempo hoy. ¿En qué te ayudo?</p>
      <div style="display:flex; flex-direction:column; gap:0.6rem;">
        <button type="button" class="btn btn-outline quick-ia-opt" data-msg="Preparación rápida enviada: llega 10 min antes con tu documento.">1. Preparación antes de mi cita Otorrino</button>
        <button type="button" class="btn btn-outline quick-ia-opt" data-msg="Recordatorio post-consulta activado para tus indicaciones médicas.">2. Seguimiento después de consulta</button>
      </div>
      `
    );

    document.querySelectorAll('.quick-ia-opt').forEach((opt) => {
      opt.addEventListener('click', () => {
        const msg = opt.getAttribute('data-msg');
        closeModal();
        showToast(msg);
      });
    });
  });

  // 3. Interacciones Pantalla 2: Bienestar
  const habitForm = document.getElementById('habit-generator-form');
  const habitReminderMsg = document.getElementById('habit-reminder-msg');
  const btnConocePlan = document.getElementById('btn-conoce-plan');
  const btnAplazarHabito = document.getElementById('btn-aplazar-habito');
  const btnRecordarHabito = document.getElementById('btn-recordar-habito');
  const habitReminderTime = document.getElementById('habit-reminder-time');

  habitForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const goal = document.getElementById('habit-goal').value.trim();
    const timeframe = document.getElementById('habit-timeframe').value.trim();

    habitReminderMsg.textContent = `Plan activo: ${goal} (Meta: ${timeframe})`;
    showToast('¡Plan de hábitos personalizado generado!');
  });

  btnConocePlan.addEventListener('click', () => {
    openModal(
      'Plan de Bienestar Recomendado',
      `
      <p><strong>Programa Preventivo Integral:</strong></p>
      <ul style="padding-left:1.2rem; margin-bottom:1rem; color:#0f2942;">
        <li>Sesión cardiovascular moderada — 30 min</li>
        <li>Hidratación y pausas activas cada 2 horas</li>
        <li>Chequeo preventivo trimestral</li>
      </ul>
      <button type="button" id="apply-rec-plan" class="btn btn-accent" style="width:100%;">ACTIVAR ESTE PLAN</button>
      `
    );

    document.getElementById('apply-rec-plan').addEventListener('click', () => {
      habitReminderMsg.textContent = 'Mañana empezamos con el cambio físico (Plan Activo)';
      closeModal();
      showToast('Recomendación personalizada aplicada a tu perfil.');
    });
  });

  btnAplazarHabito.addEventListener('click', () => {
    habitReminderTime.textContent = '- 06:00 pm (Aplazado)';
    showToast('Recordatorio de hábito aplazado a las 06:00 pm.');
  });

  btnRecordarHabito.addEventListener('click', () => {
    btnRecordarHabito.textContent = 'RECORDATORIO ACTIVO ✓';
    showToast('Te avisaremos mañana a las 04:00 pm para tu cambio físico.');
  });
});