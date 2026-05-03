<template>
  <div class="opportunites-container">
    <div class="page-header">
      <h2>💼 Opportunités</h2>
      <p>Découvrez les opportunités de projets, de financements et de partenariats AFGC.</p>
    </div>

    <div class="cards-grid">
      <div class="opportunity-card" v-for="item in opportunities" :key="item.id">
        <h3>{{ item.title }}</h3>
        <p>{{ item.description }}</p>
        <div class="opportunity-footer">
          <span>{{ item.type }}</span>
          <button @click="apply(item.id)">Postuler</button>
        </div>
      </div>
    </div>

    <p class="success-msg" v-if="message">✅ {{ message }}</p>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const message = ref('')
const opportunities = ref([
  { id: 1, title: 'Appel d’offres BTP', description: 'Projet de construction de route sur 25 km.', type: 'Candidature ouverte' },
  { id: 2, title: 'Financement PME', description: 'Aide financière pour entreprise en croissance.', type: 'Dossier à déposer' },
  { id: 3, title: 'Partenariat export', description: 'Accompagnement pour exportation vers l’UEMOA.', type: 'Postuler maintenant' }
])

const apply = (id) => {
  const item = opportunities.value.find(op => op.id === id)
  if (item) {
    message.value = `Votre candidature pour « ${item.title} » a bien été prise en compte.`
    setTimeout(() => { message.value = '' }, 5000)
  }
}
</script>

<style scoped>
.opportunites-container {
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

.cards-grid {
  display: grid;
  gap: 18px;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
}

.opportunity-card {
  background: white;
  border-radius: 18px;
  padding: 24px;
  box-shadow: 0 14px 32px rgba(0,0,0,0.08);
}

.opportunity-card h3 {
  color: #1a5276;
  margin-bottom: 12px;
}

.opportunity-card p {
  color: #555;
  line-height: 1.6;
  margin-bottom: 18px;
}

.opportunity-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
}

.opportunity-footer span {
  color: #888;
  font-size: 13px;
}

.opportunity-footer button {
  background: #1a5276;
  color: white;
  border: none;
  border-radius: 12px;
  padding: 10px 16px;
  cursor: pointer;
}

.success-msg {
  margin-top: 20px;
  color: #1a7c59;
  font-weight: 600;
}
</style>
