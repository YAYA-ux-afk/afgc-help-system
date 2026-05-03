(function () {

  const GUIDES = [
    {
      id: 'onboarding',
      title: '🏠 Bienvenue sur la plateforme AFGC',
      isOnboarding: true,
      steps: [
        {
          element: '.sidebar, aside, nav',
          popover: {
            title: '🧭 Menu de navigation',
            description: 'Utilisez ce menu pour naviguer entre tous les services AFGC.',
            side: 'right'
          }
        },
        {
          element: '.topbar, header',
          popover: {
            title: '👋 Barre de navigation',
            description: 'Retrouvez ici votre nom et les informations de votre session.',
            side: 'bottom'
          }
        },
        {
          element: '.stats-bar, .stat-item',
          popover: {
            title: '📊 Vos statistiques',
            description: 'Un résumé rapide de vos dossiers, cotisations et notifications.',
            side: 'bottom'
          }
        },
        {
          element: '.dashboard, .dash-card',
          popover: {
            title: '🏠 Vos services',
            description: 'Accédez à tous vos services AFGC depuis ces cartes.',
            side: 'top'
          }
        },
        {
          element: '#afgc-help-btn',
          popover: {
            title: '❓ Centre d\'aide',
            description: 'Cliquez sur ce bouton à tout moment pour relancer un guide ou chercher de l\'aide.',
            side: 'left'
          }
        }
      ]
    },
    {
      id: 'cotisation',
      title: '💳 Comment payer votre cotisation',
      isOnboarding: false,
      steps: [
        {
          element: '#field-numero',
          popover: {
            title: '1️⃣ Numéro de membre',
            description: 'Entrez votre numéro de membre AFGC.',
            side: 'bottom'
          }
        },
        {
          element: '#field-annee',
          popover: {
            title: '2️⃣ Année',
            description: 'Sélectionnez l\'année de cotisation.',
            side: 'bottom'
          }
        },
        {
          element: '#field-montant',
          popover: {
            title: '3️⃣ Montant',
            description: 'Entrez le montant en FCFA.',
            side: 'bottom'
          }
        },
        {
          element: '#field-mode',
          popover: {
            title: '4️⃣ Mode de paiement',
            description: 'Choisissez votre mode de paiement.',
            side: 'bottom'
          }
        },
        {
          element: '#field-preuve',
          popover: {
            title: '5️⃣ Preuve',
            description: 'Téléversez votre reçu de paiement.',
            side: 'bottom'
          }
        }
      ]
    },
    {
      id: 'garantie',
      title: '🛡️ Soumettre une demande de garantie',
      isOnboarding: false,
      steps: [
        {
          element: '#field-raison',
          popover: {
            title: '1️⃣ Raison sociale',
            description: 'Entrez le nom officiel de votre entreprise.',
            side: 'bottom'
          }
        },
        {
          element: '#field-type',
          popover: {
            title: '2️⃣ Type de garantie',
            description: 'Choisissez le type de caution adapté.',
            side: 'bottom'
          }
        },
        {
          element: '#field-montant-garantie',
          popover: {
            title: '3️⃣ Montant',
            description: 'Indiquez le montant de la garantie en FCFA.',
            side: 'bottom'
          }
        },
        {
          element: '#field-beneficiaire',
          popover: {
            title: '4️⃣ Bénéficiaire',
            description: 'L\'entité en faveur de laquelle la garantie est émise.',
            side: 'bottom'
          }
        },
        {
          element: '#field-date',
          popover: {
            title: '5️⃣ Date d\'expiration',
            description: 'La date de fin de validité de la garantie.',
            side: 'bottom'
          }
        },
        {
          element: '#field-mainlevee',
          popover: {
            title: '6️⃣ Mainlevée',
            description: 'Les conditions sous lesquelles la garantie sera levée.',
            side: 'bottom'
          }
        },
        {
          element: '#field-docs',
          popover: {
            title: '7️⃣ Documents',
            description: 'Téléversez tous les documents justificatifs requis.',
            side: 'bottom'
          }
        }
      ]
    },
    {
      id: 'profil',
      title: '👤 Compléter votre profil',
      isOnboarding: false,
      steps: [
        {
          element: '#field-nom',
          popover: {
            title: '1️⃣ Nom complet',
            description: 'Indiquez votre nom et prénom complets.',
            side: 'bottom'
          }
        },
        {
          element: '#field-tel',
          popover: {
            title: '2️⃣ Téléphone',
            description: 'Votre numéro de contact principal.',
            side: 'bottom'
          }
        },
        {
          element: '#field-entreprise',
          popover: {
            title: '3️⃣ Entreprise',
            description: 'Le nom de votre entreprise ou organisation.',
            side: 'bottom'
          }
        },
        {
          element: '#field-ifu',
          popover: {
            title: '4️⃣ IFU',
            description: 'Votre identifiant fiscal unique — obligatoire.',
            side: 'bottom'
          }
        }
      ]
    }
  ]

  const Storage = {
    getSeenGuides: () => JSON.parse(localStorage.getItem('afgc_seen_guides') || '[]'),
    markAsSeen: (guideId) => {
      const seen = Storage.getSeenGuides()
      if (!seen.includes(guideId)) {
        seen.push(guideId)
        localStorage.setItem('afgc_seen_guides', JSON.stringify(seen))
      }
    },
    hasSeen: (guideId) => Storage.getSeenGuides().includes(guideId),
    isFirstVisit: () => !localStorage.getItem('afgc_visited'),
    markVisited: () => localStorage.setItem('afgc_visited', 'true')
  }

  function loadDriverJS(callback) {
    if (window.driver && window.driver.js) {
      callback()
      return
    }
    const link = document.createElement('link')
    link.rel = 'stylesheet'
    link.href = 'https://cdn.jsdelivr.net/npm/driver.js@1.0.1/dist/driver.css'
    document.head.appendChild(link)

    const script = document.createElement('script')
    script.src = 'https://cdn.jsdelivr.net/npm/driver.js@1.0.1/dist/driver.js.iife.js'
    script.onload = callback
    document.head.appendChild(script)
  }

  function startGuide(guide) {
    loadDriverJS(() => {
      const validSteps = guide.steps.filter(step => document.querySelector(step.element))

      if (validSteps.length === 0) {
        alert('⚠️ Aucun élément trouvé sur cette page pour ce guide.')
        return
      }

      const driverObj = window.driver.js.driver({
        showProgress: true,
        nextBtnText: 'Suivant →',
        prevBtnText: '← Précédent',
        doneBtnText: '✅ Terminer',
        progressText: 'Étape {{current}} sur {{total}}',
        onDestroyed: () => Storage.markAsSeen(guide.id),
        steps: validSteps
      })

      driverObj.drive()
    })
  }

  function createWidget() {
    const style = document.createElement('style')
    style.textContent = `
      #afgc-help-btn {
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 55px;
        height: 55px;
        border-radius: 50%;
        background: #1a5276;
        color: white;
        font-size: 24px;
        border: none;
        cursor: pointer;
        z-index: 99999;
        box-shadow: 0 4px 15px rgba(26,82,118,0.4);
        transition: transform 0.2s;
      }
      #afgc-help-btn:hover { transform: scale(1.1); }

      #afgc-help-panel {
        position: fixed;
        bottom: 95px;
        right: 30px;
        width: 300px;
        background: white;
        border-radius: 12px;
        padding: 20px;
        box-shadow: 0 4px 20px rgba(0,0,0,0.15);
        z-index: 99998;
        border-top: 4px solid #1a5276;
        display: none;
        font-family: Segoe UI, sans-serif;
      }
      #afgc-help-panel.open { display: block; }
      #afgc-help-panel h3 {
        color: #1a5276;
        margin: 0 0 15px;
        font-size: 15px;
      }
      #afgc-search {
        width: 100%;
        padding: 10px;
        border: 1px solid #ddd;
        border-radius: 8px;
        margin-bottom: 12px;
        font-size: 13px;
        box-sizing: border-box;
      }
      #afgc-search:focus { outline: none; border-color: #1a5276; }
      .afgc-guide-item {
        padding: 10px;
        cursor: pointer;
        border-radius: 6px;
        font-size: 13px;
        color: #333;
        border-bottom: 1px solid #f0f0f0;
        display: flex;
        align-items: center;
        gap: 8px;
      }
      .afgc-guide-item:hover { background: #eaf0f6; color: #1a5276; }
      .afgc-seen-badge {
        font-size: 10px;
        background: #eafaf1;
        color: #1e8449;
        padding: 2px 6px;
        border-radius: 10px;
        margin-left: auto;
      }
    `
    document.head.appendChild(style)

    const btn = document.createElement('button')
    btn.id = 'afgc-help-btn'
    btn.innerHTML = '?'
    btn.title = 'Centre d\'aide AFGC'
    document.body.appendChild(btn)

    const panel = document.createElement('div')
    panel.id = 'afgc-help-panel'
    panel.innerHTML = `
      <h3>🏛️ Centre d'aide AFGC</h3>
      <input id="afgc-search" placeholder="Rechercher un guide..." />
      <div id="afgc-guides-list"></div>
    `
    document.body.appendChild(panel)

    btn.addEventListener('click', () => {
      panel.classList.toggle('open')
      renderGuides('')
    })

    document.getElementById('afgc-search').addEventListener('input', (e) => {
      renderGuides(e.target.value)
    })
  }

  function renderGuides(search) {
    const list = document.getElementById('afgc-guides-list')
    const filtered = GUIDES.filter(g =>
      g.title.toLowerCase().includes(search.toLowerCase())
    )
    list.innerHTML = filtered.map(guide => `
      <div class="afgc-guide-item" data-id="${guide.id}">
        ${guide.title}
        ${Storage.hasSeen(guide.id) ? '<span class="afgc-seen-badge">✅ Vu</span>' : ''}
      </div>
    `).join('')

    list.querySelectorAll('.afgc-guide-item').forEach(item => {
      item.addEventListener('click', () => {
        const guide = GUIDES.find(g => g.id === item.dataset.id)
        document.getElementById('afgc-help-panel').classList.remove('open')
        startGuide(guide)
      })
    })
  }

  function checkOnboarding() {
    if (Storage.isFirstVisit()) {
      Storage.markVisited()
      const onboarding = GUIDES.find(g => g.isOnboarding)
      if (onboarding && !Storage.hasSeen(onboarding.id)) {
        setTimeout(() => startGuide(onboarding), 1500)
      }
    }
  }

  function init() {
    createWidget()
    checkOnboarding()
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init)
  } else {
    init()
  }

})()