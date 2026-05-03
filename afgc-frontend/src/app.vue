<template>
  <div>
    <LoginPage v-if="!user" @logged-in="handleLogin" />
    <div v-else class="app-layout">

      <!-- Sidebar -->
      <aside class="sidebar">
        <div class="sidebar-logo">
          <h2>🏛️ AFGC S.A</h2>
          <p>Espace Membre</p>
        </div>
        <nav class="sidebar-nav">
          <a href="#" class="nav-item" :class="{ active: currentPage === 'dashboard' }" @click.prevent="currentPage = 'dashboard'">🏠 Tableau de bord</a>
          <a href="#" class="nav-item" :class="{ active: currentPage === 'cotisation' }" @click.prevent="currentPage = 'cotisation'">💳 Cotisation</a>
          <a href="#" class="nav-item" :class="{ active: currentPage === 'garantie' }" @click.prevent="currentPage = 'garantie'">🛡️ Garantie</a>
          <a href="#" class="nav-item" :class="{ active: currentPage === 'caution' }" @click.prevent="currentPage = 'caution'">⚓ Caution</a>
          <a href="#" class="nav-item" :class="{ active: currentPage === 'profil' }" @click.prevent="currentPage = 'profil'">👤 Profil</a>
          <a href="#" class="nav-item" :class="{ active: currentPage === 'opportunites' }" @click.prevent="currentPage = 'opportunites'">💼 Opportunités</a>
          <a href="#" class="nav-item" :class="{ active: currentPage === 'formations' }" @click.prevent="currentPage = 'formations'">📅 Formations</a>
          <a v-if="user.role === 'admin'" href="#" class="nav-item" :class="{ active: currentPage === 'admin' }" @click="currentPage = 'admin'">⚙️ Administration</a>
        </nav>
        <button class="logout-btn" @click="logout">🚪 Déconnexion</button>
      </aside>

      <!-- Main content -->
      <div class="main-content">

        <!-- Topbar -->
        <header class="topbar">
          <h1>{{ pageTitle }}</h1>
          <div class="user-info">
            <span>👋 Bienvenue, <strong>{{ user.nom }}</strong></span>
          </div>
        </header>

        <!-- Page Admin -->
        <AdminPage v-if="currentPage === 'admin'" />
        <CotisationPage v-else-if="currentPage === 'cotisation'" />
        <GarantiePage v-else-if="currentPage === 'garantie'" />
        <CautionPage v-else-if="currentPage === 'caution'" />
        <ProfilPage v-else-if="currentPage === 'profil'" :user="user" />
        <OpportunitesPage v-else-if="currentPage === 'opportunites'" />
        <FormationsPage v-else-if="currentPage === 'formations'" />

        <!-- Dashboard -->
        <div v-else>
          <!-- Stats -->
          <div class="stats-bar">
            <div class="stat-item">
              <span class="stat-number">1</span>
              <span class="stat-label">Dossier en cours</span>
            </div>
            <div class="stat-item">
              <span class="stat-number">2026</span>
              <span class="stat-label">Cotisation à jour</span>
            </div>
            <div class="stat-item">
              <span class="stat-number">3</span>
              <span class="stat-label">Notifications</span>
            </div>
            <div class="stat-item">
              <span class="stat-number">✅</span>
              <span class="stat-label">Profil complété</span>
            </div>
          </div>

          <!-- Dashboard cards -->
          <div class="dashboard">
            <div id="step-accueil" class="dash-card green">
              <div class="card-icon">🏠</div>
              <div class="card-info">
                <h3>Tableau de bord</h3>
                <p>Votre espace personnel</p>
              </div>
            </div>
            <div id="step-cotisation" class="dash-card">
              <div class="card-icon">💳</div>
              <div class="card-info">
                <h3>Cotisation</h3>
                <p>Gérer vos paiements</p>
              </div>
            </div>
            <div id="step-garantie" class="dash-card">
              <div class="card-icon">🛡️</div>
              <div class="card-info">
                <h3>Garantie</h3>
                <p>Vos demandes en cours</p>
              </div>
            </div>
            <div id="step-profil" class="dash-card">
              <div class="card-icon">👤</div>
              <div class="card-info">
                <h3>Profil</h3>
                <p>Vos informations</p>
              </div>
            </div>
            <div class="dash-card">
              <div class="card-icon">⚓</div>
              <div class="card-info">
                <h3>Caution</h3>
                <p>Cautions bancaires</p>
              </div>
            </div>
            <div class="dash-card">
              <div class="card-icon">📅</div>
              <div class="card-info">
                <h3>Formations</h3>
                <p>Événements & formations</p>
              </div>
            </div>
          </div>
        </div>

      </div>

      <!-- Widget d'aide -->
      <HelpWidget :user="user" />

    </div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import LoginPage from './components/LoginPage.vue'
import HelpWidget from './components/HelpWidget.vue'
import AdminPage from './components/AdminPage.vue'
import CotisationPage from './components/CotisationPage.vue'
import GarantiePage from './components/GarantiePage.vue'
import ProfilPage from './components/ProfilPage.vue'
import CautionPage from './components/CautionPage.vue'
import FormationsPage from './components/FormationsPage.vue'
import OpportunitesPage from './components/OpportunitesPage.vue'

const user = ref(JSON.parse(localStorage.getItem('user')))
const currentPage = ref('dashboard')
const pageTitle = computed(() => {
  if (currentPage.value === 'admin') return 'Administration'
  if (currentPage.value === 'cotisation') return 'Cotisation'
  if (currentPage.value === 'garantie') return 'Garantie'
  if (currentPage.value === 'caution') return 'Caution'
  if (currentPage.value === 'profil') return 'Profil'
  if (currentPage.value === 'opportunites') return 'Opportunités'
  if (currentPage.value === 'formations') return 'Formations'
  return 'Tableau de bord'
})

const handleLogin = (loggedUser) => {
  user.value = loggedUser
}

const logout = () => {
  localStorage.clear()
  user.value = null
  currentPage.value = 'dashboard'
}
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  font-family: 'Segoe UI', sans-serif;
}

body {
  background: #f0f2f5;
  overflow-x: hidden;
}

.app-layout {
  display: flex;
  min-height: 100vh;
  position: relative;
}

.sidebar {
  width: 240px;
  min-width: 240px;
  background: #1a5276;
  display: flex;
  flex-direction: column;
  padding: 20px 0;
  position: fixed;
  height: 100vh;
  z-index: 100;
}

.sidebar-logo {
  padding: 0 20px 20px;
  border-bottom: 1px solid rgba(255,255,255,0.2);
  margin-bottom: 20px;
}

.sidebar-logo h2 {
  color: white;
  font-size: 20px;
}

.sidebar-logo p {
  color: rgba(255,255,255,0.7);
  font-size: 12px;
}

.sidebar-nav {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 5px;
  padding: 0 10px;
}

.nav-item {
  color: rgba(255,255,255,0.8);
  text-decoration: none;
  padding: 12px 15px;
  border-radius: 8px;
  font-size: 14px;
  transition: all 0.2s;
}

.nav-item:hover, .nav-item.active {
  background: rgba(255,255,255,0.2);
  color: white;
}

.logout-btn {
  margin: 10px;
  padding: 12px;
  background: rgba(255,255,255,0.15);
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 14px;
}

.logout-btn:hover {
  background: rgba(255,255,255,0.25);
}

.main-content {
  margin-left: 240px;
  flex: 1;
  display: flex;
  flex-direction: column;
  width: calc(100% - 240px);
}

.topbar {
  background: white;
  padding: 20px 30px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 2px 10px rgba(0,0,0,0.05);
  border-bottom: 3px solid #1a5276;
}

.topbar h1 {
  font-size: 22px;
  color: #1a5276;
}

.user-info {
  color: #555;
  font-size: 14px;
}

.user-info strong {
  color: #1a5276;
}

.stats-bar {
  display: flex;
  gap: 15px;
  padding: 20px 30px 0;
}

.stat-item {
  background: white;
  border-radius: 10px;
  padding: 15px 25px;
  flex: 1;
  text-align: center;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
  border-top: 3px solid #1a5276;
}

.stat-number {
  display: block;
  font-size: 24px;
  font-weight: bold;
  color: #1a5276;
}

.stat-label {
  font-size: 12px;
  color: #888;
}

.dashboard {
  padding: 20px 30px 30px;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.dash-card {
  background: white;
  border-radius: 12px;
  padding: 25px;
  display: flex;
  align-items: center;
  gap: 15px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.05);
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;
  border-left: 4px solid #1a5276;
}

.dash-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 20px rgba(0,0,0,0.1);
}

.dash-card.green {
  background: #1a5276;
  color: white;
}

.dash-card.green .card-info h3,
.dash-card.green .card-info p {
  color: white;
}

.card-icon {
  font-size: 32px;
}

.card-info h3 {
  font-size: 16px;
  color: #333;
  margin-bottom: 4px;
}

.card-info p {
  font-size: 12px;
  color: #888;
}
</style>