<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/dashboard"></ion-back-button>
        </ion-buttons>
        <ion-title>Modul Kompetensi</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content :fullscreen="true" class="ion-padding">
      <ion-searchbar placeholder="Cari modul..."></ion-searchbar>
      
      <ion-grid v-if="modules.length > 0">
        <ion-row>
          <ion-col size="12" size-md="6" size-lg="4" v-for="(module, index) in modules" :key="module.id">
            <ion-card class="module-card" :class="getCardClass(index)" @click="viewDetails(module.id)">
              <ion-card-header>
                <div class="card-header-flex">
                  <ion-card-title>{{ module.name }}</ion-card-title>
                  <ion-buttons>
                    <ion-button fill="clear" size="small" @click.stop="openEditModuleModal(module)">
                      <ion-icon slot="icon-only" :icon="pencil"></ion-icon>
                    </ion-button>
                    <ion-button fill="clear" size="small" @click.stop="confirmDelete(module.id)">
                      <ion-icon slot="icon-only" :icon="trash" color="danger"></ion-icon>
                    </ion-button>
                  </ion-buttons>
                </div>
              </ion-card-header>
              <ion-card-content>
                <p>{{ module.description }}</p>
              </ion-card-content>
            </ion-card>
          </ion-col>
        </ion-row>
      </ion-grid>

      <div v-else class="empty-state">
        <p>Belum ada modul yang tersedia.</p>
        <ion-button @click="openAddModuleModal">
          <ion-icon slot="start" :icon="add"></ion-icon>
          Tambah Modul Baru
        </ion-button>
      </div>

      <ion-fab vertical="bottom" horizontal="end" slot="fixed">
        <ion-fab-button @click="openAddModuleModal">
          <ion-icon :icon="add"></ion-icon>
        </ion-fab-button>
      </ion-fab>

    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { 
  IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonGrid, IonRow, IonCol, 
  IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonButtons, IonButton,
  IonIcon, IonFab, IonFabButton, IonSearchbar, modalController, alertController, 
  onIonViewWillEnter, useIonRouter, IonBackButton 
} from '@ionic/vue';
import { api } from '@/services/apiService';
import AddModuleModal from '@/components/AddModuleModal.vue';
import { add, pencil, trash } from 'ionicons/icons';

const modules = ref<any[]>([]);

const fetchModules = async () => {
  try {
    const response = await api.getAllModules();
    modules.value = response.data;
  } catch (error) {
    console.error("Gagal mengambil data modul:", error);
  }
};

onIonViewWillEnter(() => {
  fetchModules();
});

// FUNGSI BARU UNTUK PEWARNAAN KARTU DINAMIS
const getCardClass = (index: number) => {
  const colors = ['card-blue', 'card-pink', 'card-yellow', 'card-green'];
  // Gunakan operator modulo (%) untuk berputar melalui array warna
  return colors[index % colors.length];
};

const openAddModuleModal = async () => {
  const modal = await modalController.create({ component: AddModuleModal });
  await modal.present();
  const { role } = await modal.onDidDismiss();
  if (role === 'confirm') fetchModules();
};

const openEditModuleModal = async (module: any) => {
  const modal = await modalController.create({
    component: AddModuleModal,
    componentProps: { moduleToEdit: module }
  });
  await modal.present();
  const { role } = await modal.onDidDismiss();
  if (role === 'confirm') fetchModules();
};

const ionRouter = useIonRouter();

const confirmDelete = async (id: number) => {
  const alert = await alertController.create({
    header: 'Konfirmasi',
    message: 'Apakah Anda yakin ingin menghapus modul ini?',
    buttons: [
      { text: 'Batal', role: 'cancel' },
      { text: 'Hapus', role: 'confirm', handler: () => deleteModule(id) },
    ],
  });
  await alert.present();
};

const deleteModule = async (id: number) => {
  try {
    await api.deleteModule(id);
    fetchModules();
  } catch (error: any) {
    console.error("Gagal menghapus modul:", error);
    alert(error.response?.data?.message || 'Gagal menghapus modul.');
  }
};

const viewDetails = (id: number) => {
  ionRouter.navigate(`/modules/${id}`);
};
</script>

<style scoped>
/* Ambil variabel warna dari dashboard untuk konsistensi */
:root {
  --comp-blue: #e3f2fd;
  --comp-pink: #fce4ec;
  --comp-yellow: #fffde7;
  --comp-green: #e8f5e9; /* Warna baru untuk variasi */
}

ion-searchbar {
  margin-bottom: 16px;
}

.module-card {
  cursor: pointer;
  transition: transform 0.2s ease-in-out;
  min-height: 150px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.module-card:hover {
  transform: translateY(-5px);
}

.card-header-flex {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
}

.card-header-flex ion-card-title {
  font-size: 1.1rem;
  font-weight: bold;
}

.card-header-flex ion-buttons {
  margin-left: auto;
}

.module-card ion-card-content p {
  color: #666;
}

/* Class untuk warna latar belakang kartu */
.card-blue { background-color: var(--comp-blue); }
.card-pink { background-color: var(--comp-pink); }
.card-yellow { background-color: var(--comp-yellow); }
.card-green { background-color: var(--comp-green); }

.empty-state {
  text-align: center;
  margin-top: 30vh;
  transform: translateY(-50%);
  color: #888;
}
</style>