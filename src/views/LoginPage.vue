<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>Login LMS</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content :fullscreen="true" class="ion-padding">
      
      <ion-item>
        <ion-label position="floating">Email</ion-label>
        <ion-input type="email" v-model="email"></ion-input>
      </ion-item>

      <ion-item>
        <ion-label position="floating">Password</ion-label>
        <ion-input type="password" v-model="password"></ion-input>
      </ion-item>

      <ion-button expand="block" @click="handleLogin" class="ion-margin-top">
        Login
      </ion-button>

      <ion-button expand="block" fill="clear" router-link="/register">
        Belum punya akun? Register
      </ion-button>

    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { 
  IonPage, IonHeader, IonToolbar, IonTitle, IonContent, 
  IonItem, IonLabel, IonInput, IonButton 
} from '@ionic/vue';
import axios from 'axios';
import { useIonRouter } from '@ionic/vue';

const email = ref('');
const password = ref('');

const ionRouter = useIonRouter();

const handleLogin = async () => {

  try {
    const response = await axios.post(`${import.meta.env.VITE_API_URL}/auth/login`, {
      email: email.value,
      password: password.value,
    });

  
    const token = response.data.token;
    console.log('Login Berhasil! Token:', token);

  
    localStorage.setItem('user_token', token);

  
    ionRouter.navigate('/dashboard', 'forward', 'replace');
    
  } catch (error) {
    console.error('Login Gagal:', error);
  
    alert('Login Gagal! Periksa kembali email dan password Anda.');
  }
};
</script>