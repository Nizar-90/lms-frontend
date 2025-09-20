<template>
  <div class="sidebar-left-content">
    <h2 class="sidebar-logo">adhivasindo</h2>
    <ion-list>
      <ion-item button :class="{ 'active-item': activeMenu === 'dashboard' }">
        <ion-icon :icon="home" slot="start"></ion-icon>
        <ion-label>Dashboard</ion-label>
      </ion-item>
      <ion-item button router-link="/tabs/tab2">
        <ion-icon :icon="book" slot="start"></ion-icon>
        <ion-label>Modul</ion-label>
      </ion-item>
      <ion-item button>
        <ion-icon :icon="people" slot="start"></ion-icon>
        <ion-label>Peserta</ion-label>
      </ion-item>
      <ion-item button>
        <ion-icon :icon="chatbubbles" slot="start"></ion-icon>
        <ion-label>Group Chat</ion-label>
      </ion-item>
      <ion-item button>
        <ion-icon :icon="personCircle" slot="start"></ion-icon>
        <ion-label>Pemateri</ion-label>
      </ion-item>
    </ion-list>
    <ion-list class="bottom-menu">
      <ion-item button router-link="/tabs/tab1">
        <ion-icon :icon="person" slot="start"></ion-icon>
        <ion-label>Profile</ion-label>
      </ion-item>
      <ion-item button>
        <ion-icon :icon="settings" slot="start"></ion-icon>
        <ion-label>Settings</ion-label>
      </ion-item>
      <ion-item button>
        <ion-icon :icon="calendar" slot="start"></ion-icon>
        <ion-label>Kalender</ion-label>
      </ion-item>
      <ion-item button class="logout-button">
        <ion-icon :icon="logOut" slot="start"></ion-icon>
        <ion-label class="logout-label">Log Out</ion-label>
      </ion-item>
    </ion-list>
  </div>
</template>

<script setup lang="ts">
import { IonList, IonItem, IonIcon } from '@ionic/vue';
import { 
  home, book, people, chatbubbles, personCircle, person, settings, 
  calendar, logOut 
} from 'ionicons/icons';

defineProps({
  activeMenu: {
    type: String,
    required: true
  }
});
</script>

<style scoped>
.sidebar-left-content {
  background-color: rgb(42,37,69);
  height: 100%;
  position: relative; 
}

.sidebar-logo {
  color: white;
  text-align: center;
  font-weight: bold;
  font-size: 1.5rem;
  padding-top: 16px;
  margin-bottom: 24px;
}

ion-list {
  background-color: transparent;
}

ion-item {
  --background: transparent;
  --color: white;
  --padding-start: 24px; 
  --inner-padding-end: 24px;
}

ion-item ion-icon {
  color: var(--text-secondary);
  font-size: 24px;
}

ion-item.active-item {
  --color: white;
  border-left: 3px solid var(--active-menu-color); 
  --padding-start: 21px; 
}

ion-item.active-item ion-icon {
  color: var(--active-menu-color);
}

.bottom-menu {
  position: absolute;
  bottom: 0;
  width: 100%;
}
</style>