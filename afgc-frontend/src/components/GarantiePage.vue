<template>
  <div class="garantie-container">

    <div class="page-header">
      <h2>🛡️ Demande de Garantie</h2>
      <p>Remplissez ce formulaire pour soumettre votre demande de garantie bancaire</p>
    </div>

    <div class="form-card">
      <h3>📋 Informations de la demande</h3>

      <!-- Raison sociale -->
      <div class="form-group">
        <label>
          Raison sociale de l'entreprise
          <span class="tooltip-icon" @mouseenter="showTip('raison')" @mouseleave="hideTip()">?</span>
        </label>
        <input id="field-raison" v-model="form.raison" placeholder="Ex: BTP Solutions SARL" />
        <div class="tooltip-box" v-if="activeTip === 'raison'">
          💡 Indiquez le nom officiel de votre entreprise tel qu'il apparaît sur votre registre de commerce.
        </div>
      </div>

      <!-- Type de garantie -->
      <div class="form-group">
        <label>
          Type de garantie
          <span class="tooltip-icon" @mouseenter="showTip('type')" @mouseleave="hideTip()">?</span>
        </label>
        <select id="field-type" v-model="form.type">
          <option value="">-- Sélectionnez un type --</option>
          <option value="soumission">Caution de soumission</option>
          <option value="bonne_execution">Caution de bonne exécution</option>
          <option value="restitution">Caution de restitution d'avance</option>
          <option value="retenue">Caution de retenue de garantie</option>
        </select>
        <div class="tooltip-box" v-if="activeTip === 'type'">
          💡 La caution de soumission garantit votre participation à un appel d'offres. La caution de bonne exécution garantit la réalisation du marché.
        </div>
      </div>

      <!-- Montant -->
      <div class="form-group">
        <label>
          Montant de la garantie (FCFA)
          <span class="tooltip-icon" @mouseenter="showTip('montant')" @mouseleave="hideTip()">?</span>
        </label>
        <input id="field-montant-garantie" v-model="form.montant" type="number" placeholder="Ex: 5000000" />
        <div class="tooltip-box" v-if="activeTip === 'montant'">
          💡 Le montant correspond généralement à un pourcentage du marché (2% à 5% pour la soumission, 5% à 10% pour la bonne exécution).
        </div>
      </div>

      <!-- Bénéficiaire -->
      <div class="form-group">
        <label>
          Bénéficiaire de la garantie
          <span class="tooltip-icon" @mouseenter="showTip('beneficiaire')" @mouseleave="hideTip()">?</span>
        </label>
        <input id="field-beneficiaire" v-model="form.beneficiaire" placeholder="Ex: Ministère des Travaux Publics" />
        <div class="tooltip-box" v-if="activeTip === 'beneficiaire'">
          💡 Le bénéficiaire est l'entité en faveur de laquelle la garantie est émise (maître d'ouvrage, donneur d'ordre).
        </div>
      </div>

      <!-- Date d'expiration -->
      <div class="form-group">
        <label>
          Date d'expiration souhaitée
          <span class="tooltip-icon" @mouseenter="showTip('date')" @mouseleave="hideTip()">?</span>
        </label>
        <input id="field-date" v-model="form.date" type="date" />
        <div class="tooltip-box" v-if="activeTip === 'date'">
          💡 La durée de validité doit couvrir toute la période du marché. Prévoyez une marge de 30 jours supplémentaires.
        </div>
      </div>

      <!-- Mainlevée -->
      <div class="form-group">
        <label>
          Conditions de mainlevée
          <span class="tooltip-icon" @mouseenter="showTip('mainlevee')" @mouseleave="hideTip()">?</span>
        </label>
        <textarea id="field-mainlevee" v-model="form.mainlevee" placeholder="Décrivez les conditions de mainlevée..." rows="3"></textarea>
        <div class="tooltip-box" v-if="activeTip === 'mainlevee'">
          💡 La mainlevée de garantie est la libération de l'engagement de l'AFGC. Elle intervient à la fin du marché ou sur demande du bénéficiaire.
        </div>
      </div>

      <!-- Documents requis -->
      <div class="form-group">
        <label>
          Documents justificatifs
          <span class="tooltip-icon" @mouseenter="showTip('docs')" @mouseleave="hideTip()">?</span>
        </label>
        <input id="field-docs" type="file" multiple accept=".pdf,.jpg,.png" />
        <div class="tooltip-box" v-if="activeTip === 'docs'">
          💡 Documents requis : Registre de commerce, Attestation fiscale, Lettre de soumission, Plan de financement. Formats : PDF, JPG, PNG.
        </div>
      </div>

      <!-- Boutons -->
      <div class="form-actions">
        <button @click="launchGuide" class="btn-guide">🎯 Guide pas-à-pas</button>
        <button @click="submitForm" class="btn-submit">✅ Soumettre la demande</button>
      </div>

      <p class="success-msg" v-if="submitted">
        ✅ Votre demande de garantie a été soumise ! L'équipe AFGC vous contactera sous 72h ouvrables.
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
  raison: '',
  type: '',
  montant: '',
  beneficiaire: '',
  date: '',
  mainlevee: ''
})

const showTip = (tip) => activeTip.value = tip
const hideTip = () => activeTip.value = ''

const submitForm = () => {
  if (!form.value.raison || !form.value.type || !form.value.montant || !form.value.beneficiaire) {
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
          description: 'Choisissez le type de caution adapté à votre marché.',
          side: 'bottom'
        }
      },
      {
        element: '#field-montant-garantie',
        popover: {
          title: '3️⃣ Montant',
          description: 'Indiquez le montant exact de la garantie en FCFA.',
          side: 'bottom'
        }
      },
      {
        element: '#field-beneficiaire',
        popover: {
          title: '4️⃣ Bénéficiaire',
          description: 'Indiquez l\'entité en faveur de laquelle la garantie est émise.',
          side: 'bottom'
        }
      },
      {
        element: '#field-date',
        popover: {
          title: '5️⃣ Date d\'expiration',
          description: 'Choisissez la date de fin de validité de la garantie.',
          side: 'bottom'
        }
      },
      {
        element: '#field-mainlevee',
        popover: {
          title: '6️⃣ Mainlevée',
          description: 'Décrivez les conditions sous lesquelles la garantie sera levée.',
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
  })
  driverObj.drive()
}
</script>

<style scoped>
.garantie-container {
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

input, select, textarea {
  width: 100%;
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 14px;
  transition: border 0.2s;
  font-family: 'Segoe UI', sans-serif;
}

input:focus, select:focus, textarea:focus {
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