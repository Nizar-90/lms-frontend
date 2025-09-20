<template>
  <ion-page>
    <ion-content :fullscreen="true">
      <div class="profile-header"></div>

      <div class="profile-content">
        <div v-if="user.id">
          <ion-avatar @click="triggerFileUpload">
            <img :src="user.photo_url ? backendUrl + user.photo_url : 'https://ionicframework.com/docs/img/demos/avatar.svg'" alt="User Photo" />
            <div class="overlay">
              <ion-icon :icon="cameraOutline"></ion-icon>
            </div>
          </ion-avatar>

          <input type="file" ref="fileInput" @change="handleFileChange" accept="image/*" style="display: none;" />
          
          <div class="profile-info">
            <h2>{{ user.name }}</h2>
            <p>{{ user.email }}</p>
          </div>

          <ion-list :inset="true" class="action-list">
            <ion-item button>
              <ion-icon :icon="createOutline" slot="start" color="primary"></ion-icon>
              <ion-label>Edit Profil</ion-label>
            </ion-item>
            <ion-item button>
              <ion-icon :icon="lockClosedOutline" slot="start" color="medium"></ion-icon>
              <ion-label>Ubah Password</ion-label>
            </ion-item>
            <ion-item button @click="handleLogout">
              <ion-icon :icon="logOutOutline" slot="start" color="danger"></ion-icon>
              <ion-label color="danger">Logout</ion-label>
            </ion-item>
          </ion-list>
        </div>

        <div v-else class="loading-container">
          <ion-spinner name="crescent"></ion-spinner>
          <p>Memuat profil...</p>
        </div>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { onIonViewWillEnter, useIonRouter } from '@ionic/vue';
import { 
  IonPage, IonContent, IonAvatar, IonButton, IonIcon, 
  IonList, IonItem, IonLabel, IonSpinner 
} from '@ionic/vue';
// Belum tambahkan ikon baru
import { cameraOutline, createOutline, lockClosedOutline, logOutOutline } from 'ionicons/icons';
import { api } from '@/services/apiService';

const user = ref<any>({});
const fileInput = ref<HTMLInputElement | null>(null);
const ionRouter = useIonRouter();

const backendUrl = import.meta.env.VITE_API_URL.replace('/api', '');

const fetchUserData = async () => {
  try {
    const response = await api.getProfile();
    user.value = response.data;
  } catch (error) {
    console.error("Gagal mengambil data user:", error);
    handleLogout();
  }
};

const triggerFileUpload = () => {
  fileInput.value?.click();
};

const handleFileChange = async (event: Event) => {
  const target = event.target as HTMLInputElement;
  const file = target.files?.[0];
  if (!file) return;

  const formData = new FormData();
  formData.append('photo', file);

  try {
    const response = await api.uploadPhoto(formData);
    user.value.photo_url = response.data.photo_url;
  } catch (error) {
    console.error("Gagal upload foto:", error);
    alert("Gagal mengupload foto. Pastikan ukuran di bawah 5MB.");
  }
};

const handleLogout = () => {
  localStorage.removeItem('user_token');
  ionRouter.navigate('/login', 'root', 'replace');
};

onIonViewWillEnter(() => {
  fetchUserData();
});
</script>

<style scoped>
/* Menggunakan variabel warna dari dashboard untuk konsistensi */
:root {
  --banner-bg: linear-gradient(135deg, #6a11cb 0%, #2575fc 100%);
}

ion-content {
  --background: #f4f5f8; /* Warna latar belakang abu-abu muda seperti sidebar kanan */
}

.profile-header {
  height: 150px;
  background: var(--banner-bg);
  border-radius: 0 0 30px 30px;
  box-shadow: 0 4px 15px rgba(0,0,0,0.1);
}

.profile-content {
  padding: 0 16px;
  /* Tarik konten ke atas agar avatar bisa menimpa header */
  margin-top: -75px; 
}

ion-avatar {
  width: 120px;
  height: 120px;
  margin: 0 auto;
  border: 5px solid white;
  box-shadow: 0 4px 10px rgba(0,0,0,0.1);
  position: relative;
  cursor: pointer;
  display: block;
}

.overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  color: white;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 2rem;
  opacity: 0;
  transition: opacity 0.3s ease;
  border-radius: 50%;
}

ion-avatar:hover .overlay {
  opacity: 1;
}

.profile-info {
  text-align: center;
  margin-top: 16px;
  margin-bottom: 24px;
}

.profile-info h2 {
  font-weight: bold;
  font-size: 1.5rem;
  color: #333;
  margin: 0;
}

.profile-info p {
  color: #777;
  margin: 4px 0 0;
}

/* Style untuk daftar aksi/menu */
.action-list {
  --border-radius: 16px;
}

.loading-container {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 100%;
  color: #888;
}
</style>