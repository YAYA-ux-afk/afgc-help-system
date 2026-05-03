<template>
  <div class="profil-container">

    <div class="page-header">
      <h2>👤 Mon Profil</h2>
      <p>Complétez vos informations personnelles et professionnelles</p>
    </div>

    <!-- Carte info membre -->
    <div class="profil-card membre-card">
      <div class="membre-avatar">{{ user.nom.charAt(0) }}</div>
      <div class="membre-info">
        <h3>{{ user.nom }}</h3>
        <p>{{ user.email }}</p>
        <span class="badge-role">{{ user.role === 'admin' ? '⚙️ Administrateur' : '👤 Membre' }}</span>
      </div>
    </div>

    <div class="form-card">
      <h3>📋 Informations personnelles</h3>

      <!-- Nom complet -->
      <div class="form-group">
        <label>
          Nom complet
          <span class="tooltip-icon" @mouseenter="showTip('nom')" @mouseleave="hideTip()">?</span>
        </label>
        <input id="field-nom" v-model="form.nom" :placeholder="user.nom" />
        <div class="tooltip-box" v-if="activeTip === 'nom'">
          💡 Indiquez votre nom et prénom complets tels qu'ils apparaissent sur votre pièce d'identité.
        </div>
      </div>

      <!-- Téléphone -->
      <div class="form-group">
        <label>
          Numéro de téléphone
          <span class="tooltip-icon" @mouseenter="showTip('tel')" @mouseleave="hideTip()">?</span>
        </label>
        <input id="field-tel" v-model="form.tel" placeholder="Ex: +229 97 00 00 00" />
        <div class="tooltip-box" v-if="activeTip === 'tel'">
          💡 Indiquez votre numéro de téléphone principal avec l'indicatif pays (+229 pour le Bénin).
        </div>
      </div>

      <!-- Entreprise -->
      <div class="form-group">
        <label>
          Entreprise / Organisation
          <span class="tooltip-icon" @mouseenter="showTip('entreprise')" @mouseleave="hideTip()">?</span>
        </label>
        <input id="field-entreprise" v-model="form.entreprise" placeholder="Ex: BTP Solutions SARL" />
        <div class="tooltip-box" v-if="activeTip === 'entreprise'">
          💡 Indiquez le nom de votre entreprise ou organisation. Si vous êtes indépendant, indiquez votre activité principale.
        </div>
      </div>

      <!-- Secteur -->
      <div class="form-group">
        <label>
          Secteur d'activité
          <span class="tooltip-icon" @mouseenter="showTip('secteur')" @mouseleave="hideTip()">?</span>
        </label>
        <select id="field-secteur" v-model="form.secteur">
          <option value="">-- Sélectionnez un secteur --</option>
          <option value="btp">BTP / Construction</option>
          <option value="commerce">Commerce</option>
          <option value="industrie">Industrie</option>
          <option value="service">Services</option>
          <option value="agriculture">Agriculture</option>
          <option value="tech">Technologies</option>
        </select>
        <div class="tooltip-box" v-if="activeTip === 'secteur'">
          💡 Sélectionnez le secteur d'activité principal de votre entreprise. Cela nous permet de mieux adapter nos services à vos besoins.
        </div>
      </div>

      <!-- IFU -->
      <div class="form-group">
        <label>
          Numéro IFU
          <span class="tooltip-icon" @mouseenter="showTip('ifu')" @mouseleave="hideTip()">?</span>
        </label>
        <input id="field-ifu" v-model="form.ifu" placeholder="Ex: 3201800012345" />
        <div class="tooltip-box" v-if="activeTip === 'ifu'">
          💡 L'Identifiant Fiscal Unique (IFU) est attribué par la Direction Générale des Impôts. Il est obligatoire pour toute demande de garantie.
        </div>
      </div>

      <!-- Adresse -->
      <div class="form-group">
        <label>
          Adresse complète
          <span class="tooltip-icon" @mouseenter="showTip('adresse')" @mouseleave="hideTip()">?</span>
        </label>
        <textarea id="field-adresse" v-model="form.adresse" placeholder="Ex: Cotonou, Quartier Akpakpa, Rue 123" rows="2"></textarea>
        <div class="tooltip-box" v-if="activeTip === 'adresse'">
          💡 Indiquez l'adresse complète de votre siège social ou de votre lieu de résidence.
        </div>
      </div>

      <!-- Photo de profil -->
      <div class="form-group">
        <label>
          Photo de profil
          <span class="tooltip-icon" @mouseenter="showTip('photo')" @mouseleave="hideTip()">?</span>
        </label>
        <input id="field-photo" type="file" accept=".jpg,.jpeg,.png" />
        <div class="tooltip-box" v-if="activeTip === 'photo'">
          💡 Téléversez une photo professionnelle de bonne qualité. Formats acceptés : JPG, PNG. Taille maximale : 2MB.
        </div>
      </div>

      <!-- Boutons -->
      <div class="form-actions">
        <button @click="launchGuide" class="btn-guide">🎯 Guide pas-à-pas</button>
        <button @click="saveProfile" class="btn-submit">💾 Enregistrer le profil</button>
      </div>

      <p class="success-msg" v-if="saved">
        ✅ Votre profil a été mis à jour avec succès !
      </p>

    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { driver } from 'driver.js'
import 'driver.js/dist/driver.css'

const props = defineProps({
  user: Object
})

const activeTip = ref('')
const saved = ref(false)

const form = ref({
  nom: '',
  tel: '',
  entreprise: '',
  secteur: '',
  ifu: '',
  adresse: ''
})

const showTip = (tip) => activeTip.value = tip
const hideTip = () => activeTip.value = ''

const saveProfile = () => {
  saved.value = true
  setTimeout(() => saved.value = false, 4000)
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
        element: '#field-secteur',
        popover: {
          title: '4️⃣ Secteur',
          description: 'Votre secteur d\'activité principal.',
          side: 'bottom'
        }
      },
      {
        element: '#field-ifu',
        popover: {
          title: '5️⃣ Numéro IFU',
          description: 'Votre identifiant fiscal unique — obligatoire.',
          side: 'bottom'
        }
      },
      {
        element: '#field-adresse',
        popover: {
          title: '6️⃣ Adresse',
          description: 'Votre adresse complète de résidence ou siège social.',
          side: 'bottom'
        }
      },
      {
        element: '#field-photo',
        popover: {
          title: '7️⃣ Photo de profil',
          description: 'Ajoutez une photo professionnelle pour compléter votre profil.',
          side: 'bottom'
        }
      }
    ]
  })
  driverObj.drive()
}
</script>

<style scoped>
.profil-container {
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

.profil-card {
  background: white;
  border-radius: 12px;
  padding: 25px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.05);
  margin-bottom: 20px;
  max-width: 700px;
}

.membre-card {
  display: flex;
  align-items: center;
  gap: 20px;
  border-left: 4px solid #1a5276;
}

.membre-avatar {
  width: 60px;
  height: 60px;
  background: #1a5276;
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: bold;
}

.membre-info h3 {
  color: #1a5276;
  font-size: 18px;
  margin-bottom: 4px;
}

.membre-info p {
  color: #888;
  font-size: 13px;
  margin-bottom: 8px;
}

.badge-role {
  background: #eaf0f6;
  color: #1a5276;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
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
  font-family: 'Segoe UI', sans-serif;
  transition: border 0.2s;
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