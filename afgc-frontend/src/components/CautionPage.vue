<template>
  <div class="caution-container">
    <div class="page-header">
      <h2>⚓ Demande de Caution</h2>
      <p>Soumettez votre demande de caution bancaire en quelques minutes.</p>
    </div>

    <div class="form-card">
      <h3>📋 Informations de la caution</h3>

      <div class="form-group">
        <label>Objet de la caution</label>
        <input v-model="form.objet" placeholder="Ex: Caution de soumission" />
      </div>

      <div class="form-group">
        <label>Montant demandé (FCFA)</label>
        <input v-model="form.montant" type="number" placeholder="Ex: 7500000" />
      </div>

      <div class="form-group">
        <label>Durée souhaitée</label>
        <input v-model="form.duree" type="text" placeholder="Ex: 6 mois" />
      </div>

      <div class="form-group">
        <label>Bénéficiaire</label>
        <input v-model="form.beneficiaire" placeholder="Ex: Ministère des Travaux Publics" />
      </div>

      <div class="form-actions">
        <button @click="submitForm" class="btn-submit">✅ Soumettre la caution</button>
      </div>

      <p class="success-msg" v-if="submitted">
        ✅ Votre demande de caution a bien été enregistrée. Nous vous contacterons sous 48h.
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const submitted = ref(false)
const form = ref({
  objet: '',
  montant: '',
  duree: '',
  beneficiaire: ''
})

const submitForm = () => {
  if (!form.value.objet || !form.value.montant || !form.value.duree || !form.value.beneficiaire) {
    alert('⚠️ Veuillez remplir tous les champs obligatoires.')
    return
  }
  submitted.value = true
  setTimeout(() => { submitted.value = false }, 5000)
}
</script>

<style scoped>
.caution-container {
  padding: 30px;
}

.page-header {
  margin-bottom: 24px;
}

.page-header h2 {
  color: #1a5276;
  font-size: 24px;
}

.page-header p {
  color: #666;
  margin-top: 8px;
}

.form-card {
  background: white;
  border-radius: 16px;
  padding: 28px;
  box-shadow: 0 12px 35px rgba(0,0,0,0.05);
  max-width: 760px;
}

.form-group {
  margin-bottom: 18px;
}

.form-group label {
  display: block;
  margin-bottom: 8px;
  font-weight: 600;
}

.form-group input {
  width: 100%;
  padding: 12px 14px;
  border: 1px solid #d3d7df;
  border-radius: 10px;
}

.form-actions {
  margin-top: 20px;
}

.btn-submit {
  background: #1a5276;
  color: white;
  border: none;
  padding: 12px 24px;
  border-radius: 12px;
  cursor: pointer;
}

.success-msg {
  margin-top: 18px;
  color: #1a7c59;
  font-weight: 600;
}
</style>
