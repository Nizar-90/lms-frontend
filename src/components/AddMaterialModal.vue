<template>
  <ion-header>
    <ion-toolbar>
      <ion-buttons slot="start">
        <ion-button @click="cancel">Cancel</ion-button>
      </ion-buttons>
      <ion-title>{{ materialToEdit ? 'Edit Materi' : 'Tambah Materi Baru' }}</ion-title>
      <ion-buttons slot="end">
        <ion-button :strong="true" @click="confirm">Simpan</ion-button>
      </ion-buttons>
    </ion-toolbar>
  </ion-header>
  <ion-content class="ion-padding">

    <ion-item>
      <ion-label position="floating">Pilih Modul</ion-label>
      <ion-select v-model="moduleId" interface="popover">
        <ion-select-option v-for="mod in modules" :key="mod.id" :value="mod.id">
          {{ mod.name }}
        </ion-select-option>
      </ion-select>
    </ion-item>

    <ion-item>
      <ion-label position="floating">Judul Materi</ion-label>
      <ion-input v-model="title" placeholder="Contoh: Pengenalan HTML"></ion-input>
    </ion-item>

    <ion-item>
      <ion-label position="floating">Konten Materi</ion-label>
      <ion-textarea v-model="content" placeholder="Isi materi di sini..." :auto-grow="true"></ion-textarea>
    </ion-item>

  </ion-content>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButtons, IonButton, 
         IonItem, IonLabel, IonInput, IonTextarea, modalController, 
         IonSelect, IonSelectOption } from '@ionic/vue';
import { api } from '@/services/apiService';

const props = defineProps({
  materialToEdit: Object
});

const modules = ref<any[]>([]);
const moduleId = ref(null);
const title = ref('');
const content = ref('');

onMounted(async () => {
  try {
    const response = await api.getAllModules();
    modules.value = response.data;


    if (props.materialToEdit) {
      moduleId.value = props.materialToEdit.module_id;
      title.value = props.materialToEdit.title;
      content.value = props.materialToEdit.content;
    }
  } catch (error) {
    console.error("Gagal mengambil daftar modul:", error);
  }
});

const cancel = () => modalController.dismiss(null, 'cancel');

const confirm = async () => {
  if (!moduleId.value || !title.value || !content.value) {
    alert('Semua field harus diisi!');
    return;
  }
  try {
    const materialData = {
      module_id: moduleId.value,
      title: title.value,
      content: content.value,
    };
    let response;

    if (props.materialToEdit) {
        response = await api.updateMaterial(props.materialToEdit.id, materialData);
    } else {
    
      response = await api.createMaterial(materialData);
    }
    return modalController.dismiss(response.data, 'confirm');
  } catch (error) {
    alert('Gagal menyimpan materi. Coba lagi.');
    console.error(error);
  }
};
</script>