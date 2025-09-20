<template>
  <ion-header>
    <ion-toolbar>
      <ion-buttons slot="start">
        <ion-button @click="cancel">Cancel</ion-button>
      </ion-buttons>
      <ion-title>{{ moduleToEdit ? 'Edit Modul' : 'Tambah Modul Baru' }}</ion-title>
      <ion-buttons slot="end">
        <ion-button :strong="true" @click="confirm">Simpan</ion-button>
      </ion-buttons>
    </ion-toolbar>
  </ion-header>
  <ion-content class="ion-padding">
    <ion-item>
      <ion-label position="floating">Nama Modul</ion-label>
      <ion-input v-model="name" placeholder="Contoh: Pemrograman Dasar"></ion-input>
    </ion-item>
    <ion-item>
      <ion-label position="floating">Deskripsi</ion-label>
      <ion-textarea v-model="description" placeholder="Jelaskan isi modul ini"></ion-textarea>
    </ion-item>
  </ion-content>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import {
  IonContent, IonHeader, IonTitle, IonToolbar, IonButtons,
  IonButton, IonItem, IonLabel, IonInput, IonTextarea, modalController,
} from '@ionic/vue';
import { api } from '@/services/apiService';

const props = defineProps({
  moduleToEdit: Object
});

const name = ref('');
const description = ref('');

onMounted(() => {

  if (props.moduleToEdit) {
    name.value = props.moduleToEdit.name;
    description.value = props.moduleToEdit.description;
  }
});

const cancel = () => {

  return modalController.dismiss(null, 'cancel');
};

const confirm = async () => {
  if (!name.value) {
    alert('Nama modul tidak boleh kosong.');
    return;
  }
  try {
    const moduleData = {
      name: name.value,
      description: description.value,
    };

    let response;
  
    if (props.moduleToEdit) {
      response = await api.updateModule(props.moduleToEdit.id, moduleData);
    } else {
    
      response = await api.createModule({
      name: name.value,
      description: description.value,
    });
    }
    
    
  
    return modalController.dismiss(response.data, 'confirm');
  } catch (error) {
    alert('Gagal menyimpan modul. Coba lagi.');
    console.error(error);
  }
};
</script>