<template>
  <div>
    <!-- Bouton aide flottant -->
    <button class="help-btn" @click="toggleWidget">?</button>

    <!-- Panel d'aide -->
    <div class="help-panel" v-if="isOpen">
      <h3>Centre d'aide AFGC</h3>
      <input
        v-model="search"
        placeholder="Rechercher un guide..."
        class="search-input"
      />
      <ul>
        <li
          v-for="guide in filteredGuides"
          :key="guide.id"
          @click="startGuide(guide)"
        >
          📖 {{ guide.title }}
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import axios from 'axios'
import { driver } from 'driver.js'
import 'driver.js/dist/driver.css'

const props = defineProps({
  user: Object
})

const isOpen = ref(false)
const search = ref('')
const guides = ref([])

const toggleWidget = () => {
  isOpen.value = !isOpen.value
}

const filteredGuides = computed(() => {
  return guides.value.filter(g =>
    g.title.toLowerCase().includes(search.value.toLowerCase())
  )
})

const startGuide = async (guide) => {
  isOpen.value = false

  if (props.user && props.user.is_first_login) {
    await axios.put(`http://localhost:3000/api/auth/first-login/${props.user.id}`)
    props.user.is_first_login = false
    localStorage.setItem('user', JSON.stringify(props.user))
  }

  let steps = []

  if (guide.title.includes('Bienvenue')) {
    steps = [
      {
        element: '#step-accueil',
        popover: {
          title: '🏠 Tableau de bord',
          description: 'Voici votre espace personnel AFGC. Tout commence ici !',
          side: 'bottom'
        }
      },
      {
        element: '#step-cotisation',
        popover: {
          title: '💳 Cotisation',
          description: 'Payez et suivez vos cotisations annuelles facilement.',
          side: 'bottom'
        }
      },
      {
        element: '#step-garantie',
        popover: {
          title: '🛡️ Garantie',
          description: 'Soumettez et gérez vos demandes de garantie ici.',
          side: 'bottom'
        }
      },
      {
        element: '#step-profil',
        popover: {
          title: '👤 Profil',
          description: 'Complétez votre profil pour accéder à tous les services.',
          side: 'bottom'
        }
      }
    ]
  } else if (guide.title.includes('cotisation')) {
    steps = [
      {
        element: '#step-cotisation',
        popover: {
          title: '💳 Etape 1 - Cotisation',
          description: 'Cliquez ici pour accéder au formulaire de paiement.',
          side: 'bottom'
        }
      },
      {
        element: '#step-profil',
        popover: {
          title: '📋 Etape 2 - Vérifiez votre profil',
          description: 'Assurez-vous que vos informations sont à jour avant de payer.',
          side: 'bottom'
        }
      }
    ]
  } else if (guide.title.includes('garantie')) {
    steps = [
      {
        element: '#step-garantie',
        popover: {
          title: '🛡️ Demande de garantie',
          description: 'Cliquez ici pour initier votre demande de cautionnement.',
          side: 'bottom'
        }
      }
    ]
  } else if (guide.title.includes('profil')) {
    steps = [
      {
        element: '#step-profil',
        popover: {
          title: '👤 Compléter le profil',
          description: 'Renseignez toutes vos informations professionnelles ici.',
          side: 'bottom'
        }
      }
    ]
  }

  const driverObj = driver({
    showProgress: true,
    nextBtnText: 'Suivant →',
    prevBtnText: '← Précédent',
    doneBtnText: '✅ Terminer',
    progressText: 'Étape {{current}} sur {{total}}',
    steps: steps
  })

  driverObj.drive()
}

onMounted(async () => {
  try {
    const res = await axios.get('http://localhost:3000/api/guides')
    guides.value = res.data

    if (props.user && props.user.is_first_login) {
      const guideOnboarding = guides.value.find(g => g.is_onboarding == 1)
      if (guideOnboarding) {
        setTimeout(() => {
          startGuide(guideOnboarding)
        }, 1000)
      }
    }

  } catch (e) {
    console.log('Erreur chargement guides', e)
  }
})
</script>

<style scoped>
.help-btn {
  position: fixed;
  bottom: 30px;
  right: 30px;
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background-color: #1a5276;
  color: white;
  font-size: 22px;
  border: none;
  cursor: pointer;
  z-index: 9999;
  box-shadow: 0 4px 15px rgba(26, 82, 118, 0.4);
}

.help-btn:hover {
  background-color: #154360;
}

.help-panel {
  position: fixed;
  bottom: 90px;
  right: 30px;
  width: 300px;
  background: white;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 4px 20px rgba(0,0,0,0.15);
  z-index: 9998;
  border-top: 4px solid #1a5276;
}

h3 {
  margin: 0 0 15px;
  color: #1a5276;
  font-size: 16px;
}

.search-input {
  width: 100%;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 8px;
  margin-bottom: 10px;
  box-sizing: border-box;
  font-size: 13px;
}

.search-input:focus {
  outline: none;
  border-color: #1a5276;
}

ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

li {
  padding: 10px;
  cursor: pointer;
  border-radius: 6px;
  font-size: 13px;
  color: #333;
  border-bottom: 1px solid #f0f0f0;
}

li:hover {
  background: #eaf0f6;
  color: #1a5276;
}
</style>