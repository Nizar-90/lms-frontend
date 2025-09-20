<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/tabs/tab2"></ion-back-button>
        </ion-buttons>
        <ion-title>{{ module.name || 'Detail Modul' }}</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content class="ion-padding">
      <div v-if="module.id">
        <h1>{{ module.name }}</h1>
        <p>{{ module.description }}</p>
        
        <hr/>
        
        <h2>Materi Pembelajaran</h2>
        <ion-list v-if="materials.length > 0">
          <ion-item v-for="material in materials" :key="material.id">
            <ion-label>{{ material.title }}</ion-label>
          </ion-item>
        </ion-list>
        <p v-else>Belum ada materi untuk modul ini.</p>
      </div>
      <div v-else>
        <p>Memuat data modul...</p>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRoute } from 'vue-router';
import { onIonViewWillEnter } from '@ionic/vue';
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, 
         IonButtons, IonBackButton, IonList, IonItem, IonLabel } from '@ionic/vue';
import { api } from '@/services/apiService';

const route = useRoute();
const moduleId = Number(route.params.id);

const module = ref<any>({});
const materials = ref<any[]>([]);

const fetchData = async () => {
  try {
    const [moduleRes, materialsRes] = await Promise.all([
      api.getModuleById(moduleId),
      api.getMaterialsByModule(moduleId)
    ]);
    module.value = moduleRes.data;
    materials.value = materialsRes.data.data; 
  } catch (error) {
    console.error("Gagal mengambil detail data:", error);
  }
};

onIonViewWillEnter(() => {
  fetchData();
});
</script>