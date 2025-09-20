<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/tabs/tab2"></ion-back-button>
        </ion-buttons>
        <ion-title>Browse Materi</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content :fullscreen="true" class="ion-padding" ref="contentRef">
      <ion-searchbar
        placeholder="Cari materi..."
        v-model="searchTerm"
        @ionChange="handleSearch"
        :debounce="500"
      ></ion-searchbar>

      <ion-grid v-if="materials.length > 0">
        <ion-row>
          <ion-col size="12" size-md="6" v-for="material in materials" :key="material.id">
            <ion-card class="material-card">
              <ion-card-header @click="viewMaterialDetails(material.id)">
                <ion-card-subtitle>{{ material.module?.name || 'Tanpa Modul' }}</ion-card-subtitle>
                <ion-card-title>{{ material.title }}</ion-card-title>
              </ion-card-header>
              <ion-card-content @click="viewMaterialDetails(material.id)">
                <p>{{ truncate(material.content, 100) }}</p>
              </ion-card-content>
              <div class="card-footer">
                <ion-buttons>
                  <ion-button fill="clear" size="small" @click.stop="openEditMaterialModal(material)">
                    <ion-icon slot="icon-only" :icon="pencil"></ion-icon>
                  </ion-button>
                  <ion-button fill="clear" size="small" @click.stop="confirmDelete(material.id)">
                    <ion-icon slot="icon-only" :icon="trash" color="danger"></ion-icon>
                  </ion-button>
                </ion-buttons>
              </div>
            </ion-card>
          </ion-col>
        </ion-row>
      </ion-grid>

      <div v-if="pagination.totalPages > 1" class="pagination-controls">
        <ion-button
          fill="outline"
          @click="goToPage(pagination.currentPage - 1)"
          :disabled="pagination.currentPage <= 1"
        >
          <ion-icon slot="icon-only" :icon="chevronBack"></ion-icon>
        </ion-button>
        <span>
          Halaman {{ pagination.currentPage }} dari {{ pagination.totalPages }}
        </span>
        <ion-button
          fill="outline"
          @click="goToPage(pagination.currentPage + 1)"
          :disabled="pagination.currentPage >= pagination.totalPages"
        >
          <ion-icon slot="icon-only" :icon="chevronForward"></ion-icon>
        </ion-button>
      </div>

      <div v-else-if="!isLoading" class="empty-state">
        <p>Tidak ada materi yang ditemukan.</p>
      </div>

      <ion-fab vertical="bottom" horizontal="end" slot="fixed">
        <ion-fab-button @click="openAddMaterialModal">
          <ion-icon :icon="add"></ion-icon>
        </ion-fab-button>
      </ion-fab>

      <ion-infinite-scroll
        @ionInfinite="loadMore"
        :disabled="isInfiniteDisabled"
      >
        <ion-infinite-scroll-content
          loading-spinner="bubbles"
          loading-text="Memuat lebih banyak..."
        >
        </ion-infinite-scroll-content>
      </ion-infinite-scroll>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import {
  IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonGrid, IonRow, IonCol,
  IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, IonButtons, IonButton,
  IonIcon, IonFab, IonFabButton, IonSearchbar, IonInfiniteScroll, IonInfiniteScrollContent,
  modalController, alertController, onIonViewWillEnter, useIonRouter, IonBackButton
} from '@ionic/vue';
import { api } from '@/services/apiService';
import AddMaterialModal from '@/components/AddMaterialModal.vue';

import { add, pencil, trash, chevronBack, chevronForward } from 'ionicons/icons';

const materials = ref<any[]>([]);
const currentPage = ref(1);
const searchTerm = ref('');
const isInfiniteDisabled = ref(false);
const isLoading = ref(true);
const ionRouter = useIonRouter();
const contentRef = ref(); 


const pagination = ref({
  currentPage: 1,
  totalPages: 1,
  totalItems: 0,
});

const fetchMaterials = async (isManualPagination = false) => {
  
  if (isManualPagination) {
    materials.value = [];
  }

  isLoading.value = true;
  try {
    const response = await api.getAllMaterials({
      page: currentPage.value,
      search: searchTerm.value,
    });

    
    if (isManualPagination) {
      materials.value = response.data.data;
    } else {
      materials.value.push(...response.data.data);
    }
    
    
    pagination.value = response.data.pagination;

    
    isInfiniteDisabled.value = pagination.value.currentPage >= pagination.value.totalPages;

  } catch (error) {
    console.error("Gagal mengambil materi:", error);
  } finally {
    isLoading.value = false;
  }
};

const loadMore = (event: any) => {
  if (currentPage.value < pagination.value.totalPages) {
    currentPage.value++;
    
    fetchMaterials().finally(() => event.target.complete());
  } else {
    event.target.complete();
  }
};

const handleSearch = () => {
  currentPage.value = 1; 
  fetchMaterials(true); 
};

onIonViewWillEnter(() => {
  currentPage.value = 1;
  fetchMaterials(true);
});


const goToPage = (pageNumber: number) => {
  if (pageNumber < 1 || pageNumber > pagination.value.totalPages) return;
  currentPage.value = pageNumber;
  fetchMaterials(true); 
  
  contentRef.value?.$el.scrollToTop(500);
};


const truncate = (text: string, length: number) => {
  if (!text) return '';
  return text.length > length ? text.substring(0, length) + '...' : text;
};

const openAddMaterialModal = async () => {
 const modal = await modalController.create({
   component: AddMaterialModal,
 });
 await modal.present();
 const { data, role } = await modal.onDidDismiss();
 if (role === 'confirm') {
   handleSearch();
 }
};
const openEditMaterialModal = async (material: any) => {
 try {
   const response = await api.getMaterialById(material.id);
   const fullMaterialData = response.data;
   const modal = await modalController.create({
    component: AddMaterialModal,
    componentProps: { materialToEdit: fullMaterialData }
   });
   await modal.present();
   const { data, role } = await modal.onDidDismiss();
   if (role === 'confirm') {
    handleSearch();
   }
 } catch (error) {
   console.error("Gagal membuka mode edit:", error);
   alert("Tidak dapat mengambil data lengkap materi.");
 }
};
const confirmDelete = async (id: number) => {
 const alert = await alertController.create({
   header: 'Konfirmasi',
   message: 'Apakah Anda yakin ingin menghapus materi ini?',
   buttons: [
    { text: 'Batal', role: 'cancel' },
    { text: 'Hapus', role: 'confirm', handler: () => deleteMaterial(id), },
   ],
 });
 await alert.present();
};
const deleteMaterial = async (id: number) => {
 try {
   await api.deleteMaterial(id);
   handleSearch();
 } catch (error: any) {
   console.error("Gagal menghapus materi:", error);
   alert(error.response?.data?.message || 'Gagal menghapus materi.');
 }
};
const viewMaterialDetails = (id: number) => {
  ionRouter.navigate(`/materials/${id}`);
};
</script>

<style scoped>
/* ... (style untuk card tidak berubah) ... */
ion-searchbar {
  margin-bottom: 8px;
}
.material-card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  margin-bottom: 16px;
  box-shadow: 0 4px 8px rgba(0,0,0,0.08);
  border-radius: 12px;
  --background: #fff;
}
.material-card ion-card-header,
.material-card ion-card-content {
  cursor: pointer;
}
.material-card ion-card-subtitle {
  color: var(--ion-color-primary);
  font-weight: bold;
  font-size: 0.8rem;
}
.material-card ion-card-title {
  font-size: 1.2rem;
  font-weight: 600;
  margin-top: 4px;
}
.material-card ion-card-content p {
  color: #555;
  line-height: 1.5;
}
.card-footer {
  display: flex;
  justify-content: flex-end;
  padding: 4px 8px;
  border-top: 1px solid #f0f0f0;
}
.empty-state {
  text-align: center;
  margin-top: 30vh;
  transform: translateY(-50%);
  color: #888;
}

/* ======================================= */
/* STYLE BARU UNTUK PAGINASI */
/* ======================================= */
.pagination-controls {
  display: flex;
  justify-content: center;
  align-items: center;
  margin-top: 24px;
  margin-bottom: 16px;
}
.pagination-controls span {
  margin: 0 16px;
  font-size: 0.9rem;
  color: #666;
}
</style>