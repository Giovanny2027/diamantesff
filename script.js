document.addEventListener('DOMContentLoaded', () => {
  // ==========================================
  // 1. DATOS DEL SISTEMA
  // ==========================================
  const diamondPackages = [
    { id: 'pkg-100', amount: 100, bonus: 10, price: 0.99, label: '100 Diamantes' },
    { id: 'pkg-310', amount: 310, bonus: 31, price: 2.99, label: '310 Diamantes' },
    { id: 'pkg-520', amount: 520, bonus: 52, price: 4.99, label: '520 Diamantes' },
    { id: 'pkg-1060', amount: 1060, bonus: 106, price: 9.99, label: '1,060 Diamantes' },
    { id: 'pkg-2180', amount: 2180, bonus: 218, price: 19.99, label: '2,180 Diamantes' },
    { id: 'pkg-5600', amount: 5600, bonus: 560, price: 49.99, label: '5,600 Diamantes' }
  ];

  const loreDatabase = {
    horizon: {
      title: 'PROYECTO HORIZON: EL ORIGEN',
      code: 'CLASIFICACIÓN: NIVEL OMEGA // ARCHIVO #001',
      text: 'Tras el colapso energético global, la megacorporación Horizon tomó el control de las zonas insulares aisladas. Bajo la fachada de investigación tecnológica, diseñaron simulaciones de combate real para estudiar la evolución genética y la resistencia humana bajo presión extrema.'
    },
    bermuda: {
      title: 'ISLA BERMUDA: ZONA CERO',
      code: 'COORDENADAS: 32.3078° N, 64.7505° W // ARCHIVO #014',
      text: 'Antiguo enclave militar convertido en el campo de pruebas principal. Sus sectores —desde Peak hasta Clock Tower— esconden laboratorios subterráneos donde se sintetizan compuestos experimentales y armamento de energía dirigida.'
    },
    kelly: {
      title: 'EXPEDIENTE: KELLY (SHIMADA KIRIKO)',
      code: 'SUJETO: VELOCISTA // ARCHIVO #089',
      text: 'Atleta de pista reclutada involuntariamente tras descubrir conexiones entre su padrastro y los altos mandos de Horizon. Su velocidad sobrehumana y determinación la convirtieron en el símbolo de resistencia dentro de la isla.'
    },
    hayato: {
      title: 'CLAN SHIMADA: EL FILO CARMESÍ',
      code: 'SUJETO: HEREDERO // ARCHIVO #102',
      text: 'Último descendiente de una estirpe samurái obligada a servir a los intereses de Horizon para proteger a su familia. Domina el combate cuerpo a cuerpo y canaliza su adrenalina para atravesar blindajes enemigos.'
    }
  };

  const galleryItems = [
    {
      title: 'SECTOR CLOCK TOWER // NOCHE',
      tag: 'MAPA BERMUDA',
      img: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=900&q=80',
      desc: 'Punto estratégico de alto riesgo con visibilidad panorámica y suministros de nivel 3.'
    },
    {
      title: 'ARSENAL EVOLUTIVO CARMESÍ',
      tag: 'ARMAMENTO',
      img: 'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?auto=format&fit=crop&w=900&q=80',
      desc: 'Diseños balísticos modificados con núcleos térmicos y cadencia de disparo optimizada.'
    },
    {
      title: 'OPERACIÓN ESCUADRA TÁCTICA',
      tag: 'MODO CLASIFICATORIA',
      img: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&w=900&q=80',
      desc: 'Coordinación de 4 operadores en zona de cierre electromagnético.'
    },
    {
      title: 'PROTOCOLO CYBER-HORIZON',
      tag: 'EVENTO ESPECIAL',
      img: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=900&q=80',
      desc: 'Interfaz neuronal y trajes tácticos de infiltración nocturna.'
    }
  ];

  // ==========================================
  // 2. ESTADO DE LA APLICACIÓN
  // ==========================================
  let state = {
    selectedItem: null, // { name, diamonds, bonus, price }
    verifiedPlayer: null,
    monthlyDiamonds: 1482900
  };

  // ==========================================
  // 3. REFERENCIAS AL DOM
  // ==========================================
  const packagesGrid = document.getElementById('packages-grid');
  const playerIdInput = document.getElementById('player-id');
  const verifyIdBtn = document.getElementById('verify-id-btn');
  const playerStatus = document.getElementById('player-status');
  const selectedPkgName = document.getElementById('selected-pkg-name');
  const selectedPkgBonus = document.getElementById('selected-pkg-bonus');
  const selectedPkgPrice = document.getElementById('selected-pkg-price');
  const submitOrderBtn = document.getElementById('submit-order-btn');
  const rechargeForm = document.getElementById('recharge-form');
  const monthlyCounterEl = document.getElementById('monthly-diamonds-counter');
  const tickerTextEl = document.getElementById('ticker-text');
  const loreViewer = document.getElementById('lore-viewer');
  const galleryGrid = document.getElementById('gallery-grid');
  const modalOverlay = document.getElementById('modal-overlay');
  const modalBody = document.getElementById('modal-body');
  const modalClose = document.getElementById('modal-close');

  // ==========================================
  // 4. RENDERIZADO DE TIENDA Y SELECCIÓN
  // ==========================================
  function renderPackages() {
    packagesGrid.innerHTML = diamondPackages.map(pkg => `
      <div class="pkg-card" data-id="${pkg.id}">
        <span class="pkg-bonus-badge">+${pkg.bonus} BONO</span>
        <div>
          <div class="pkg-icon">◆</div>
          <div class="pkg-amount">${pkg.amount.toLocaleString()}</div>
          <div class="pkg-sub">Diamantes + ${pkg.bonus} extra</div>
        </div>
        <div class="pkg-price">$${pkg.price.toFixed(2)} USD</div>
      </div>
    `).join('');

    document.querySelectorAll('.pkg-card').forEach(card => {
      card.addEventListener('click', () => {
        document.querySelectorAll('.pkg-card').forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');

        const pkg = diamondPackages.find(p => p.id === card.dataset.id);
        selectOrderItem({
          name: pkg.label,
          diamonds: pkg.amount,
          bonus: pkg.bonus,
          price: pkg.price
        });
      });
    });
  }

  function selectOrderItem(item) {
    state.selectedItem = item;
    selectedPkgName.textContent = item.name;
    selectedPkgBonus.textContent = `+${item.bonus} ◆`;
    selectedPkgPrice.textContent = `$${item.price.toFixed(2)} USD`;
    updateSubmitButtonState();
  }

  // Botones de Pase Élite conectan con la terminal
  document.querySelectorAll('.select-pass-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.pkg-card').forEach(c => c.classList.remove('selected'));
      selectOrderItem({
        name: btn.dataset.name,
        diamonds: parseInt(btn.dataset.diamonds, 10),
        bonus: 0,
        price: parseFloat(btn.dataset.price)
      });
      document.getElementById('tienda').scrollIntoView({ behavior: 'smooth' });
    });
  });

  // ==========================================
  // 5. VERIFICACIÓN DE ID Y CHECKOUT
  // ==========================================
  verifyIdBtn.addEventListener('click', () => {
    const rawId = playerIdInput.value.trim();
    if (!/^\d{8,12}$/.test(rawId)) {
      playerStatus.textContent = '⚠ Ingresa un ID numérico válido (8 a 12 dígitos).';
      playerStatus.style.color = '#ff2a4b';
      state.verifiedPlayer = null;
      updateSubmitButtonState();
      return;
    }

    playerStatus.textContent = 'Conectando con servidor de Garena...';
    playerStatus.style.color = '#94a3b8';

    setTimeout(() => {
      const mockNicknames = ['DarkViper_FF', 'Kira_Crimson', 'ShadowHunter99', 'NexusGhost', 'Raptor_LATAM'];
      const randomNick = mockNicknames[parseInt(rawId.slice(-1), 10) % mockNicknames.length];
      state.verifiedPlayer = { id: rawId, nickname: randomNick };
      playerStatus.innerHTML = `✔ Jugador verificado: <strong>${randomNick}</strong> (Región: LATAM)`;
      playerStatus.style.color = '#4ade80';
      updateSubmitButtonState();
    }, 550);
  });

  playerIdInput.addEventListener('input', () => {
    state.verifiedPlayer = null;
    playerStatus.textContent = '';
    updateSubmitButtonState();
  });

  function updateSubmitButtonState() {
    submitOrderBtn.disabled = !(state.selectedItem && state.verifiedPlayer);
  }

  rechargeForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!state.selectedItem || !state.verifiedPlayer) return;

    const paymentMethod = document.querySelector('input[name="payment"]:checked').value;
    const totalDiamonds = state.selectedItem.diamonds + state.selectedItem.bonus;

    // Actualizar contador mensual en tiempo real
    updateMonthlyCounter(totalDiamonds);

    // Mostrar confirmación en modal
    openModal(`
      <div style="text-align:center; padding: 1rem 0;">
        <div style="font-size:2.5rem; color:#ff2a4b; margin-bottom:0.5rem;">◆</div>
        <h3 style="font-family:var(--font-display); margin-bottom:0.5rem;">RECARGA PROCESADA</h3>
        <p style="color:var(--text-muted); font-size:0.92rem; margin-bottom:1.25rem;">
          Los suministros han sido enviados directamente a la cuenta vinculada.
        </p>
        <div class="summary-box" style="text-align:left;">
          <div class="summary-row"><span>Jugador:</span><strong>${state.verifiedPlayer.nickname} (${state.verifiedPlayer.id})</strong></div>
          <div class="summary-row"><span>Artículo:</span><strong>${state.selectedItem.name}</strong></div>
          <div class="summary-row"><span>Acreditado:</span><strong class="accent-text mono">+${totalDiamonds.toLocaleString()} ◆</strong></div>
          <div class="summary-row"><span>Método:</span><span>${paymentMethod}</span></div>
        </div>
        <button class="btn btn-primary" onclick="document.getElementById('modal-overlay').classList.add('hidden')">ACEPTAR</button>
      </div>
    `);
  });

  // ==========================================
  // 6. CONTADOR MENSUAL Y COMPRAS EN VIVO
  // ==========================================
  function updateMonthlyCounter(addedAmount) {
    state.monthlyDiamonds += addedAmount;
    monthlyCounterEl.textContent = state.monthlyDiamonds.toLocaleString('en-US');
    monthlyCounterEl.style.color = '#ff2a4b';
    setTimeout(() => {
      monthlyCounterEl.style.color = '#ffffff';
    }, 700);
  }

  function startLivePurchasesSimulation() {
    const players = ['zKuro_07', 'Nyx_Queen', 'SniperGod_CO', 'ValkyrieX', 'TorettoFF', 'Akira_2026', 'LoboCarmesi'];
    const amounts = [100, 310, 520, 1060, 2180];

    const triggerTicker = () => {
      const user = players[Math.floor(Math.random() * players.length)];
      const amt = amounts[Math.floor(Math.random() * amounts.length)];
      tickerTextEl.innerHTML = `<strong>${user}</strong> recargó <span class="accent-text mono">${amt} ◆</span> hace un momento`;
      updateMonthlyCounter(amt);
    };

    triggerTicker();
    setInterval(triggerTicker, 7500);
  }

  // ==========================================
  // 7. LORE INTERACTIVO Y GALERÍA
  // ==========================================
  function renderLore(key) {
    const entry = loreDatabase[key];
    if (!entry) return;
    loreViewer.innerHTML = `
      <span class="lore-meta">${entry.code}</span>
      <h3>${entry.title}</h3>
      <p>${entry.text}</p>
    `;
  }

  document.querySelectorAll('.lore-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.lore-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      renderLore(tab.dataset.lore);
    });
  });

  function renderGallery() {
    galleryGrid.innerHTML = galleryItems.map((item, idx) => `
      <div class="gallery-item" data-index="${idx}">
        <img src="${item.img}" alt="${item.title}" loading="lazy">
        <div class="gallery-caption">
          <span>${item.title}</span>
          <small class="accent-text mono">[AMPLIAR]</small>
        </div>
      </div>
    `).join('');

    document.querySelectorAll('.gallery-item').forEach(el => {
      el.addEventListener('click', () => {
        const item = galleryItems[el.dataset.index];
        openModal(`
          <img src="${item.img}" alt="${item.title}" style="width:100%; border-radius:8px; margin-bottom:1rem; max-height:360px; object-fit:cover;">
          <span class="section-tag">${item.tag}</span>
          <h3 style="font-family:var(--font-display); margin-bottom:0.5rem;">${item.title}</h3>
          <p style="color:var(--text-muted); font-size:0.92rem;">${item.desc}</p>
        `);
      });
    });
  }

  // ==========================================
  // 8. UTILIDADES DE MODAL Y MENÚ MÓVIL
  // ==========================================
  function openModal(htmlContent) {
    modalBody.innerHTML = htmlContent;
    modalOverlay.classList.remove('hidden');
  }

  modalClose.addEventListener('click', () => modalOverlay.classList.add('hidden'));
  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) modalOverlay.classList.add('hidden');
  });

  document.getElementById('menu-toggle').addEventListener('click', () => {
    document.getElementById('nav-links').classList.toggle('active');
  });

  // Inicialización
  renderPackages();
  renderLore('horizon');
  renderGallery();
  startLivePurchasesSimulation();
});
