<template>
  <ion-menu content-id="main-content" class="ion-hide-lg-up">
    <ion-header>
      <ion-toolbar color="primary">
        <ion-title>adhivasindo</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content class="sidebar-left-content">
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
    </ion-content>
  </ion-menu>

  <ion-page id="main-content">
    <ion-header class="ion-hide-lg-up">
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-menu-button></ion-menu-button>
        </ion-buttons>
        <ion-title>Dashboard</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content :fullscreen="true">
      <ion-grid class="main-grid">
        <ion-row class="ion-justify-content-center">

            <ion-col size="2" class="sidebar-left ion-hide-lg-down">
                <LeftSidebar :activeMenu="activeMenu" />
            </ion-col>


          <ion-col size-lg="7" size-md="12" size-sm="12" class="main-content">
            <ion-searchbar placeholder="Cari kelas atau modul"></ion-searchbar>
            
            <ion-card class="banner-card">
              <ion-card-content>
                <div class="banner-text">
                  <h2>Pemrograman Frontend Modern dengan React dan Angular</h2>
                  <p>Pemateri: John Doe | 20 Sept 2025</p>
                </div>
                <ion-button class="start-learning-btn">MULAI LEARNING</ion-button>
              </ion-card-content>
            </ion-card>

            <div class="section-header">
              <h3>MODUL KOMPETENSI</h3>
            </div>
            <ion-grid>
              <ion-row>
                <ion-col size="12" size-md="4">
                  <ion-card class="competency-card blue">
                    <ion-card-header>
                      <ion-card-title>PEMROGRAMAN</ion-card-title>
                    </ion-card-header>
                  </ion-card>
                </ion-col>
                <ion-col size="12" size-md="4">
                  <ion-card class="competency-card pink">
                    <ion-card-header>
                      <ion-card-title>CREATIVE MARKETING</ion-card-title>
                    </ion-card-header>
                  </ion-card>
                </ion-col>
                <ion-col size="12" size-md="4">
                  <ion-card class="competency-card yellow">
                    <ion-card-header>
                      <ion-card-title>MANAGEMENT SDM</ion-card-title>
                    </ion-card-header>
                  </ion-card>
                </ion-col>
              </ion-row>
            </ion-grid>
            
            <div class="section-header">
              <h3>NILAI PESERTA</h3>
            </div>
            <div class="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Rank</th>
                    <th>Nama</th>
                    <th>Class</th>
                    <th>Modul</th>
                    <th>Point</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>1</td>
                    <td>Parjo faiza</td>
                    <td>A</td>
                    <td>Frontend</td>
                    <td>1,234</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </ion-col>

          <ion-col size="3" class="sidebar-right ion-hide-lg-down">
             <RightSidebar :user="userData" />
          </ion-col>

        </ion-row>
      </ion-grid>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { 
  IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonMenu, IonList,
  IonItem, IonIcon, IonLabel, IonButtons, IonMenuButton, IonSearchbar,
  IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonButton,
  IonGrid, IonRow, IonCol, IonAvatar
} from '@ionic/vue';
import { 
  home, book, people, chatbubbles, personCircle, person, settings, 
  calendar, logOut, arrowForward
} from 'ionicons/icons';

import LeftSidebar from '@/components/LeftSidebar.vue';
import RightSidebar from '@/components/RightSidebar.vue';

const activeMenu = ref('dashboard');

const userData = ref({
  name: 'Juliana'
});
</script>

<style scoped>

:root {
  --sidebar-bg: #0d264b;
  --sidebar-right-bg: #f4f5f8;
  --active-menu-color: #ffd700; 
  --banner-bg: linear-gradient(135deg, #6a11cb 0%, #2575fc 100%); 
  --comp-blue: #e3f2fd;
  --comp-pink: #fce4ec;
  --comp-yellow: #fffde7;
  --schedule-blue: #2575fc;
  --schedule-red: #ff4081;
  --schedule-yellow: #ffd700;
  --text-primary: #1e2022;
  --text-secondary: #8892b0;
}




.main-grid {
  height: 100%;
}
.main-grid > ion-row {
  height: 100%;
}

ion-content {
  --background: #ffffff;
}






ion-menu ion-toolbar {
  --background: var(--sidebar-bg);
  --color: white;
}
ion-menu ion-item {
  --background: transparent;
  --color: var(--text-secondary);
}
ion-menu ion-item ion-icon {
  color: var(--text-secondary);
}
ion-menu ion-item.active-item {
  --color: var(--active-menu-color);
  border-left: 3px solid var(--active-menu-color);
}
ion-menu ion-item.active-item ion-icon {
  color: var(--active-menu-color);
}
ion-menu .bottom-menu {
  position: absolute;
  bottom: 0;
  width: 100%;
}
.logout-label { color: #f53d3d; }
.logout-button { --background-hover: rgba(255, 0, 0, 0.1); }





.main-content {
  padding: 16px;
  overflow-y: auto;
}
.section-header {
  margin-top: 24px;
  margin-bottom: 12px;
}
.section-header h3 {
  font-size: 1rem;
  font-weight: bold;
  color: #666;
  text-transform: uppercase;
}


.banner-card {
  background: rgb(88, 68, 201);
  color: white;
  border-radius: 16px;
  padding: 10px;
}
.banner-card ion-card-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.banner-card h2 {
  font-size: 1.5rem;
  font-weight: bold;
  max-width: 70%;
}


.competency-card {
  min-height: 120px;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  border-radius: 12px;
}
.competency-card.blue { background-color: var(--comp-blue); }
.competency-card.pink { background-color: var(--comp-pink); }
.competency-card.yellow { background-color: var(--comp-yellow); }


.table-container {
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  overflow: hidden;
  width: 100%;
}
table {
  width: 100%;
  border-collapse: collapse;
}
th, td {
  padding: 12px 16px;
  text-align: left;
}
thead {
  background-color: var(--sidebar-right-bg);
}
tbody tr {
  border-top: 1px solid #e0e0e0;
}






</style>