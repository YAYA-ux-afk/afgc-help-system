<template>
  <div class="login-container">
    <div class="login-left">
      <div class="login-brand">
        <h1>🏛️ AFGC S.A</h1>
        <p>Africaine des Garanties et du Cautionnement</p>
      </div>
      <div class="login-tagline">
        <h2>Bienvenue sur votre espace membre</h2>
        <p>Gérez vos garanties, cautions et cotisations en toute simplicité.</p>
      </div>
      <div class="login-features">
        <div class="feature">✅ Gestion des garanties bancaires</div>
        <div class="feature">✅ Suivi des cotisations</div>
        <div class="feature">✅ Demandes de caution en ligne</div>
        <div class="feature">✅ Assistance interactive 24/7</div>
      </div>
    </div>

    <div class="login-right">
      <div class="login-box">
        <h2>Connexion</h2>
        <p class="subtitle">Accédez à votre espace personnel</p>

        <div class="form-group">
          <label>📧 Email</label>
          <input v-model="email" type="email" placeholder="votre@email.com" />
        </div>

        <div class="form-group">
          <label>🔒 Mot de passe</label>
          <input v-model="password" type="password" placeholder="••••••••" />
        </div>

        <p class="error" v-if="errorMsg">{{ errorMsg }}</p>

        <button @click="login" class="login-btn">
          Se connecter →
        </button>

        <p class="footer-note">
          Besoin d'aide ? Contactez <strong>directiongenerale@afgcsa.com</strong>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import axios from 'axios'

const email = ref('')
const password = ref('')
const errorMsg = ref('')

const emit = defineEmits(['logged-in'])

const login = async () => {
  errorMsg.value = ''
  try {
    const res = await axios.post('http://localhost:3000/api/auth/login', {
      email: email.value,
      password: password.value
    })
    localStorage.setItem('user', JSON.stringify(res.data.user))
    emit('logged-in', res.data.user)
  } catch (e) {
    errorMsg.value = 'Email ou mot de passe incorrect ❌'
  }
}
</script>

<style scoped>
.login-container {
  display: flex;
  height: 100vh;
}

/* Partie gauche */
.login-left {
  flex: 1;
  background: #1a5276;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 60px;
  color: white;
}

.login-brand h1 {
  font-size: 32px;
  margin-bottom: 5px;
}

.login-brand p {
  font-size: 14px;
  opacity: 0.8;
  margin-bottom: 50px;
}

.login-tagline h2 {
  font-size: 24px;
  margin-bottom: 15px;
  line-height: 1.4;
}

.login-tagline p {
  font-size: 15px;
  opacity: 0.8;
  margin-bottom: 40px;
}

.login-features {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.feature {
  font-size: 14px;
  opacity: 0.9;
  padding: 10px 15px;
  background: rgba(255,255,255,0.1);
  border-radius: 8px;
}

/* Partie droite */
.login-right {
  width: 450px;
  background: #f0f2f5;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px;
}

.login-box {
  background: white;
  padding: 40px;
  border-radius: 16px;
  box-shadow: 0 4px 20px rgba(0,0,0,0.08);
  width: 100%;
  border-top: 4px solid #1a5276;
}

.login-box h2 {
  color: #1a5276;
  font-size: 24px;
  margin-bottom: 5px;
}

.subtitle {
  color: #888;
  margin-bottom: 30px;
  font-size: 14px;
}

.form-group {
  margin-bottom: 20px;
}

label {
  display: block;
  margin-bottom: 6px;
  font-weight: 600;
  color: #333;
  font-size: 14px;
}

input {
  width: 100%;
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 14px;
  transition: border 0.2s;
}

input:focus {
  outline: none;
  border-color: #1a5276;
}

.login-btn {
  width: 100%;
  padding: 14px;
  background: #1a5276;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  cursor: pointer;
  margin-top: 10px;
  transition: background 0.2s;
}

.login-btn:hover {
  background: #154360;
}

.error {
  color: #e74c3c;
  font-size: 13px;
  margin-bottom: 10px;
}

.footer-note {
  text-align: center;
  font-size: 12px;
  color: #888;
  margin-top: 20px;
}
</style>