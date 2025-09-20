<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/tabs/tab3"></ion-back-button>
        </ion-buttons>
        <ion-title>Detail Materi</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content class="ion-padding">
      <div v-if="material.id">
        <h1>{{ material.title }}</h1>
        <p><strong>Modul ID:</strong> {{ material.module_id }} | <strong>Dibuat oleh User ID:</strong> {{ material.user_id }}</p>
        <hr/>
        <div class="content-body" v-html="formattedContent"></div>
      </div>
      <div v-else>
        <p>Memuat data materi...</p>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { useRoute } from 'vue-router';
import { onIonViewWillEnter } from '@ionic/vue';
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, 
         IonButtons, IonBackButton } from '@ionic/vue';
import { api } from '@/services/apiService';

const route = useRoute();
const materialId = Number(route.params.id);
const material = ref<any>({});


const formattedContent = computed(() => {
  return material.value.content ? material.value.content.replace(/\n/g, '<br />') : '';
});

const fetchMaterialDetails = async () => {
  try {
    const response = await api.getMaterialById(materialId);
    material.value = response.data;
  } catch (error) {
    console.error("Gagal mengambil detail materi:", error);
  }
};

onIonViewWillEnter(() => {
  fetchMaterialDetails();
});
</script>

<style scoped>
.content-body {
  white-space: pre-wrap; 
  line-height: 1.6;
}
</style>