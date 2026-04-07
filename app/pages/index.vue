<script setup>

import { DESTINATIONS_API_URL } from '../../utils';

const destinations = ref([]);

const fetchDestinations = async () => {
const response = await fetch(DESTINATIONS_API_URL);
try{
  if (response.ok) {
    const data = await response.json();
    destinations.value = data.data;
    }  
  }  
catch (err) {
  console.error('There was an error:', err);
}
};


onMounted(() => {
fetchDestinations();
});


</script>

<template>
  <div>
    <NuxtRouteAnnouncer />

    <ul class="destinations-list">
      <li v-for="destination in destinations" :key="destination.documentId">
        <NuxtLink :to="`/destinations/${destination.documentId}`">
        <img :src="destination.image.url" :alt="destination.name" width="500px" height="300px"/>
        <h3>{{ destination.name }}</h3>
          </NuxtLink>
      </li>
    </ul>
    
  </div>
</template>

<style scoped>
.destinations-list {
  list-style: none;
  margin:0;
  padding: 0;
}
</style>