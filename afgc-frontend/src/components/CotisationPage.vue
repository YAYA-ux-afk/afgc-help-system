<template>
  <div class="cotisation-container">

    <div class="page-header">
      <h2>💳 Paiement de Cotisation</h2>
      <p>Remplissez le formulaire ci-dessous pour régler votre cotisation annuelle</p>
    </div>

    <div class="form-card">
      <h3>📋 Informations de paiement</h3>

      <!-- Champ Numéro membre -->
      <div class="form-group">
        <label>
          Numéro de membre
          <span class="tooltip-icon" @mouseenter="showTip('numero')" @mouseleave="hideTip()">?</span>
        </label>
        <input
          id="field-numero"
          v-model="form.numero"
          placeholder="Ex: AFGC-2024-001"
        />
        <div class="tooltip-box" v-if="activeTip === 'numero'">
          💡 Votre numéro de membre se trouve sur votre carte d'adhérent ou dans l'email de confirmation d'inscription.
        </div>
      </div>

      <!-- Champ Année -->
      <div class="form-group">
        <label>
          Année de cotisation
          <span class="tooltip-icon" @mouseenter="showTip('annee')" @mouseleave="hideTip()">?</span>
        </label>
        <select id="field-annee" v-model="form.annee">
          <option value="">-- Sélectionnez une année --</option>
          <option value="2024">2024</option>
          <option value="2025">2025</option>
          <option value="2026">2026</option>
        </select>
        <div class="tooltip-box" v-if="activeTip === 'annee'">
          💡 Sélectionnez l'année pour laquelle vous souhaitez régler votre cotisation. La cotisation est annuelle.
        </div>
      </div>

      <!-- Champ Montant -->
      <div class="form-group">
        <label>
          Montant (FCFA)
          <span class="tooltip-icon" @mouseenter="showTip('montant')" @mouseleave="hideTip()">?</span>
        </label>
        <input
          id="field-montant"
          v-model="form.montant"
          placeholder="Ex: 50000"
          type="number"
        />
        <div class="tooltip-box" v-if="activeTip === 'montant'">
          💡 Le montant de la cotisation est fixé par l'AFGC selon votre catégorie de membre. Contactez l'administration si vous n'êtes pas sûr du montant.
        </div>
      </div>

      <!-- Champ Mode de paiement -->
      <div class="form-group">
        <label>
          Mode de paiement
          <span class="tooltip-icon" @mouseenter="showTip('mode')" @mouseleave="hideTip()">?</span>
        </label>
        <select id="field-mode" v-model="form.mode">
          <option value="">-- Sélectionnez un mode --</option>
          <option value="virement">Virement bancaire</option>
          <option value="mobile">Mobile Money</option>
          <option value="espece">Espèces</option>
        </select>
        <div class="tooltip-box" v-if="activeTip === 'mode'">
          💡 Le virement bancaire est recommandé pour les montants élevés. Le Mobile Money est disponible via MTN et Moov.
        </div>
      </div>

      <!-- Champ Preuve de paiement -->
      <div class="form-group">
        <label>
          Preuve de paiement
          <span class="tooltip-icon" @mouseenter="showTip('preuve')" @mouseleave="hideTip()">?</span>
        </label>
        <input
          id="field-preuve"
          type="file"
          accept=".pdf,.jpg,.png"
        />
        <div class="tooltip-box" v-if="activeTip === 'preuve'">
          💡 Téléversez le reçu de votre virement ou la capture d'écran de votre transaction Mobile Money. Formats acceptés : PDF, JPG, PNG.
        </div>
      </div>

      <!-- Boutons -->
      <div class="form-actions">
        <button @click="launchGuide" class="btn-guide">🎯 Guide pas-à-pas</button>
        <button @click="submitForm" class="btn-submit">✅ Soumettre le paiement</button>
      </div>

      <p class="success-msg" v-if="submitted">
        ✅ Votre cotisation a été soumise avec succès ! L'équipe AFGC traitera votre dossier sous 48h.
      </p>

    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { driver } from 'driver.js'
import 'driver.js/dist/driver.css'

const activeTip = ref('')
const submitted = ref(false)

const form = ref({
  numero: '',
  annee: '',
  montant: '',
  mode: ''
})

const showTip = (tip) => {
  activeTip.value = tip
}

const hideTip = () => {
  activeTip.value = ''
}

const submitForm = () => {
  if (!form.value.numero || !form.value.annee || !form.value.montant || !form.value.mode) {
    alert('⚠️ Veuillez remplir tous les champs obligatoires !')
    return
  }
  submitted.value = true
  setTimeout(() => submitted.value = false, 5000)
}

const launchGuide = () => {
  const driverObj = driver({
    showProgress: true,
    nextBtnText: 'Suivant →',
    prevBtnText: '← Précédent',
    doneBtnText: '✅ Terminer',
    progressText: 'Étape {{current}} sur {{total}}',
    steps: [
      {
        element: '#field-numero',
        popover: {
          title: '1️⃣ Numéro de membre',
          description: 'Saisissez votre numéro de membre AFGC. Il se trouve sur votre carte d\'adhérent.',
          side: 'bottom'
        }
      },
      {
        element: '#field-annee',
        popover: {
          title: '2️⃣ Année de cotisation',
          description: 'Sélectionnez l\'année pour laquelle vous réglez votre cotisation.',
          side: 'bottom'
        }
      },
      {
        element: '#field-montant',
        popover: {
          title: '3️⃣ Montant',
          description: 'Entrez le montant exact de votre cotisation en FCFA.',
          side: 'bottom'
        }
      },
      {
        element: '#field-mode',
        popover: {
          title: '4️⃣ Mode de paiement',
          description: 'Choisissez votre mode de paiement préféré.',
          side: 'bottom'
        }
      },
      {
        element: '#field-preuve',
        popover: {
          title: '5️⃣ Preuve de paiement',
          description: 'Téléversez votre reçu de paiement. C\'est obligatoire pour valider votre dossier.',
          side: 'bottom'
        }
      }
    ]
  })
  driverObj.drive()
}
</script>

<style scoped>
.cotisation-container {
  padding: 30px;
}

.page-header {
  margin-bottom: 25px;
}

.page-header h2 {
  color: #1a5276;
  font-size: 22px;
}

.page-header p {
  color: #888;
  font-size: 14px;
  margin-top: 5px;
}

.form-card {
  background: white;
  border-radius: 12px;
  padding: 30px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.05);
  border-top: 4px solid #1a5276;
  max-width: 700px;
}

.form-card h3 {
  color: #1a5276;
  margin-bottom: 25px;
  font-size: 16px;
}

.form-group {
  margin-bottom: 20px;
  position: relative;
}

label {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
  font-weight: 600;
  color: #333;
  font-size: 14px;
}

.tooltip-icon {
  width: 18px;
  height: 18px;
  background: #1a5276;
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  cursor: pointer;
  font-weight: bold;
}

.tooltip-box {
  background: #1a5276;
  color: white;
  padding: 12px 15px;
  border-radius: 8px;
  font-size: 13px;
  margin-top: 8px;
  line-height: 1.5;
}

input, select {
  width: 100%;
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 14px;
  transition: border 0.2s;
}

input:focus, select:focus {
  outline: none;
  border-color: #1a5276;
}

.form-actions {
  display: flex;
  gap: 15px;
  margin-top: 25px;
}

.btn-guide {
  padding: 12px 20px;
  background: white;
  color: #1a5276;
  border: 2px solid #1a5276;
  border-radius: 8px;
  cursor: pointer;
  font-size: 14px;
  transition: all 0.2s;
}

.btn-guide:hover {
  background: #eaf0f6;
}

.btn-submit {
  padding: 12px 25px;
  background: #1a5276;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 14px;
  transition: background 0.2s;
}

.btn-submit:hover {
  background: #154360;
}

.success-msg {
  margin-top: 20px;
  padding: 15px;
  background: #eafaf1;
  color: #1e8449;
  border-radius: 8px;
  font-size: 14px;
  border-left: 4px solid #1e8449;
}
</style>