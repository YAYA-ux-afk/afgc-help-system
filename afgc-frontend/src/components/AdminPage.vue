<template>
  <div class="admin-container">

    <div class="admin-header">
      <h2>⚙️ Administration des Guides</h2>
      <p>Gérez les guides d'aide de la plateforme AFGC</p>
    </div>

    <!-- Formulaire ajout guide -->
    <div class="admin-card">
      <h3>➕ Ajouter un nouveau guide</h3>
      <div class="form-row">
        <div class="form-group">
          <label>Titre du guide</label>
          <input v-model="newGuide.title" placeholder="Ex: Comment payer la cotisation" />
        </div>
        <div class="form-group">
          <label>Page cible</label>
          <input v-model="newGuide.page_target" placeholder="Ex: cotisation" />
        </div>
        <div class="form-group checkbox-group">
          <label>
            <input type="checkbox" v-model="newGuide.is_onboarding" />
            Guide de bienvenue (Onboarding)
          </label>
        </div>
      </div>
      <button @click="addGuide" class="btn-add">➕ Ajouter le guide</button>
      <p class="success-msg" v-if="successMsg">{{ successMsg }}</p>
    </div>

    <!-- Liste des guides -->
    <div class="admin-card">
      <h3>📋 Guides existants ({{ guides.length }})</h3>
      <table class="guides-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Titre</th>
            <th>Page cible</th>
            <th>Onboarding</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="guide in guides" :key="guide.id">
            <td>{{ guide.id }}</td>
            <td>{{ guide.title }}</td>
            <td><span class="badge">{{ guide.page_target }}</span></td>
            <td>{{ guide.is_onboarding ? '✅ Oui' : '❌ Non' }}</td>
            <td>
              <button @click="deleteGuide(guide.id)" class="btn-delete">🗑️ Supprimer</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'

const guides = ref([])
const successMsg = ref('')
const newGuide = ref({
  title: '',
  page_target: '',
  is_onboarding: false
})

const loadGuides = async () => {
  const res = await axios.get('http://localhost:3000/api/guides')
  guides.value = res.data
}

const addGuide = async () => {
  if (!newGuide.value.title || !newGuide.value.page_target) {
    alert('Remplis tous les champs !')
    return
  }
  await axios.post('http://localhost:3000/api/guides', newGuide.value)
  successMsg.value = '✅ Guide ajouté avec succès !'
  newGuide.value = { title: '', page_target: '', is_onboarding: false }
  await loadGuides()
  setTimeout(() => successMsg.value = '', 3000)
}

const deleteGuide = async (id) => {
  if (confirm('Supprimer ce guide ?')) {
    await axios.delete(`http://localhost:3000/api/guides/${id}`)
    await loadGuides()
  }
}

onMounted(loadGuides)
</script>

<style scoped>
.admin-container {
  padding: 30px;
}

.admin-header {
  margin-bottom: 25px;
}

.admin-header h2 {
  color: #1a5276;
  font-size: 22px;
}

.admin-header p {
  color: #888;
  font-size: 14px;
}

.admin-card {
  background: white;
  border-radius: 12px;
  padding: 25px;
  margin-bottom: 20px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.05);
  border-top: 4px solid #1a5276;
}

.admin-card h3 {
  color: #1a5276;
  margin-bottom: 20px;
  font-size: 16px;
}

.form-row {
  display: flex;
  gap: 15px;
  flex-wrap: wrap;
  margin-bottom: 15px;
}

.form-group {
  flex: 1;
  min-width: 200px;
}

.form-group label {
  display: block;
  margin-bottom: 6px;
  font-size: 13px;
  font-weight: 600;
  color: #333;
}

.form-group input[type="text"],
.form-group input:not([type="checkbox"]) {
  width: 100%;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 13px;
}

.form-group input:focus {
  outline: none;
  border-color: #1a5276;
}

.checkbox-group {
  display: flex;
  align-items: flex-end;
  padding-bottom: 5px;
}

.checkbox-group label {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  cursor: pointer;
}

.btn-add {
  padding: 10px 20px;
  background: #1a5276;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 14px;
}

.btn-add:hover {
  background: #154360;
}

.success-msg {
  color: green;
  margin-top: 10px;
  font-size: 13px;
}

.guides-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
}

.guides-table th {
  background: #f0f2f5;
  padding: 12px;
  text-align: left;
  color: #1a5276;
  font-weight: 600;
}

.guides-table td {
  padding: 12px;
  border-bottom: 1px solid #f0f0f0;
  color: #333;
}

.guides-table tr:hover td {
  background: #f9f9f9;
}

.badge {
  background: #eaf0f6;
  color: #1a5276;
  padding: 3px 10px;
  border-radius: 20px;
  font-size: 12px;
}

.btn-delete {
  padding: 6px 12px;
  background: #e74c3c;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 12px;
}

.btn-delete:hover {
  background: #c0392b;
}
</style>