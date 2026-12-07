<script setup lang="ts">
import Navbar from '~/components/navbar.vue';
import Banner from '~/components/banner.vue';
import BuyByCategory from '~/components/buyByCategory.vue';
import NewArrivals from '~/components/newArrivals.vue';
import Footer from '~/components/footer.vue';

useHead({
  title: 'Eter',
  titleTemplate: '%s | Moda creativa',
});
</script>

<template>
  
  <Navbar />
  <Banner />
  <BuyByCategory />
  <NewArrivals />
  <Footer />

</template>
