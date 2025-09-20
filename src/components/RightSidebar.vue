<template>
  <div class="sidebar-right-content">
    <ion-card class="profile-card">
      <ion-avatar>
        <img alt="Foto Profil" src="https://ionicframework.com/docs/img/demos/avatar.svg" />
      </ion-avatar>
      <div class="profile-text">
        <h3>SELAMAT DATANG, {{ user.name.toUpperCase() }}</h3>
        <p>DI LMS by Adhivasindo</p>
      </div>
    </ion-card>
    
    <ion-card class="calendar-card">
      <ion-card-header>
        <ion-card-title>April 2025</ion-card-title>
      </ion-card-header>
      <ion-card-content class="calendar-grid">
        <div class="day-name">S</div><div class="day-name">S</div><div class="day-name">R</div><div class="day-name">K</div><div class="day-name">J</div><div class="day-name">S</div><div class="day-name">M</div>
        <div class="day"></div><div class="day"></div><div class="day">1</div><div class="day">2</div><div class="day">3</div><div class="day">4</div><div class="day">5</div>
        <div class="day">6</div><div class="day">7</div><div class="day active-day">8</div><div class="day">9</div><div class="day">10</div><div class="day">11</div><div class="day">12</div>
      </ion-card-content>
    </ion-card>
    
    <div class="section-header">
      <h3>JADWAL PEMATERI</h3>
    </div>
    <div class="schedule-list">
      <ion-item lines="none" class="schedule-item blue">
        <ion-label>
          <h4>Storytelling dalam Pemasaran</h4>
          <p>09:00 - 11:00</p>
        </ion-label>
        <ion-icon :icon="arrowForward" slot="end"></ion-icon>
      </ion-item>
      <ion-item lines="none" class="schedule-item red">
        <ion-label>
          <h4>Pemrograman Frontend Modern</h4>
          <p>13:00 - 15:00</p>
        </ion-label>
        <ion-icon :icon="arrowForward" slot="end"></ion-icon>
      </ion-item>
      <ion-item lines="none" class="schedule-item yellow-schedule">
        <ion-label>
          <h4>Pengembangan API</h4>
          <p>15:30 - 17:00</p>
        </ion-label>
        <ion-icon :icon="arrowForward" slot="end"></ion-icon>
      </ion-item>
    </div>
    <img src="https://bif.telkomuniversity.ac.id/wp-content/uploads/2024/10/Apa-Itu-API-dan-Bagaimana-Cara-Kerjanya.webp" alt="Ilustrasi API" class="api-illustration"/>
  </div>
</template>

<script setup lang="ts">
import { 
  IonCard, IonCardHeader, IonCardTitle, IonCardContent, 
  IonAvatar, IonItem, IonLabel, IonIcon 
} from '@ionic/vue';
import { arrowForward } from 'ionicons/icons';

// Komponen ini menerima 'props' berupa objek user dari parent-nya.
defineProps({
  user: {
    type: Object,
    required: true
  }
});
</script>

<style scoped>
.sidebar-right-content {
  background-color: var(--sidebar-right-bg);
  padding: 16px;
  overflow-y: auto;
  height: 100%;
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

.profile-card {
  display: flex;
  align-items: center;
  padding: 16px;
  background-color: #fff;
  border-radius: 12px;
  box-shadow: none;
  margin-left: 0;
  margin-right: 0;
}

.profile-card ion-avatar {
  width: 50px;
  height: 50px;
  margin-right: 16px;
}

.profile-card .profile-text h3 {
  font-weight: bold;
  margin: 0;
  font-size: 1rem;
}

.profile-card .profile-text p {
  margin: 0;
  font-size: 0.9rem;
}

.calendar-card {
    background-color: rgb(42,37,69);
    color: white;
  border-radius: 12px;
  box-shadow: none;
  margin-left: 0;
  margin-right: 0;
}

.calendar-grid {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  text-align: center;
  gap: 8px;
}

.day-name { font-weight: bold; }

.day.active-day {
  background-color: var(--ion-color-primary);
  color: white;
  border-radius: 50%;
}

.schedule-list { margin-top: 16px; }

.schedule-item {
  border-radius: 8px;
  margin-bottom: 8px;
  --background: #fff;
  --padding-start: 16px;
}

.schedule-item h4 { font-weight: bold; }
.schedule-item.blue { border-left: 5px solid var(--schedule-blue); }
.schedule-item.red { border-left: 5px solid var(--schedule-red); }
.schedule-item.yellow-schedule { border-left: 5px solid var(--schedule-yellow); }

.api-illustration {
  width: 100%;
  border-radius: 8px;
  margin-top: 16px;
}
</style>