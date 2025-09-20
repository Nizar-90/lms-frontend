<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/tabs/tab1"></ion-back-button>
        </ion-buttons>
        <ion-title>Register Akun Baru</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content class="ion-padding">

      <ion-item>
        <ion-label position="floating">Nama Lengkap</ion-label>
        <ion-input type="text" v-model="name"></ion-input>
      </ion-item>

      <ion-item>
        <ion-label position="floating">Email</ion-label>
        <ion-input type="email" v-model="email"></ion-input>
      </ion-item>

      <ion-item>
        <ion-label position="floating">Password</ion-label>
        <ion-input type="password" v-model="password"></ion-input>
      </ion-item>

      <ion-button expand="block" @click="handleRegister" class="ion-margin-top">
        Register
      </ion-button>

    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { 
  IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonItem, 
  IonLabel, IonInput, IonButton, IonButtons, IonBackButton 
} from '@ionic/vue';
import { useIonRouter } from '@ionic/vue';
import { api } from '@/services/apiService';

const name = ref('');
const email = ref('');
const password = ref('');

const ionRouter = useIonRouter();

const handleRegister = async () => {
  if (!name.value || !email.value || !password.value) {
    alert('Semua field harus diisi!');
    return;
  }

  try {
    await api.register({
      name: name.value,
      email: email.value,
      password: password.value,
    });

    alert('Registrasi berhasil! Silakan login.');
    ionRouter.navigate('/tabs/tab1', 'back', 'replace');

  } catch (error: any) {
    console.error('Registrasi Gagal:', error);
    const errorMessage = error.response?.data?.message || 'Terjadi kesalahan saat registrasi.';
    alert(`Registrasi Gagal: ${errorMessage}`);
  }
};
</script>