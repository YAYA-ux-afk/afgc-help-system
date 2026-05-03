<template>
  <div class="formations-container">
    <div class="page-header">
      <h2>📅 Formations</h2>
      <p>Découvrez les prochaines sessions de formation proposées par l'AFGC.</p>
    </div>

    <div class="formation-card" v-for="formation in formations" :key="formation.id">
      <div class="formation-info">
        <div class="formation-title">{{ formation.title }}</div>
        <div class="formation-meta">{{ formation.date }} • {{ formation.location }}</div>
      </div>
      <button class="btn-register" @click="register(formation.id)">S'inscrire</button>
    </div>

    <p class="success-msg" v-if="message">✅ {{ message }}</p>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const message = ref('')
const formations = ref([
  { id: 1, title: 'Gestion des garanties bancaires', date: '15 mai 2026', location: 'Cotonou' },
  { id: 2, title: 'Conformité réglementaire AFGC', date: '23 mai 2026', location: 'Porto-Novo' },
  { id: 3, title: 'Stratégie commerciale et financement', date: '7 juin 2026', location: 'Dassa-Zoumè' }
])

const register = (id) => {
  const selected = formations.value.find(item => item.id === id)
  if (selected) {
    message.value = `Inscription confirmée pour « ${selected.title} » ! Nous vous enverrons un e-mail de confirmation.`
    setTimeout(() => { message.value = '' }, 5000)
  }
}
</script>

<style scoped>
.formations-container {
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

.formation-card {
  background: white;
  border-radius: 16px;
  padding: 22px;
  box-shadow: 0 12px 35px rgba(0,0,0,0.05);
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  margin-bottom: 16px;
}

.formation-title {
  font-size: 18px;
  font-weight: 700;
  margin-bottom: 6px;
}

.formation-meta {
  color: #666;
  font-size: 14px;
}

.btn-register {
  background: #1a5276;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 12px;
  cursor: pointer;
}

.success-msg {
  margin-top: 18px;
  color: #1a7c59;
  font-weight: 600;
}
</style>
