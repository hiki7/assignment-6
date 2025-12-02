<template>
  <div class="card">
    <div class="info">
      <p class="name">{{ student.name }}</p>
      <p class="age">Age: {{ student.age }}</p>
    </div>
    <button @click="$emit('remove')" class="remove-btn">✖</button>
  </div>
</template>

<script setup>
defineProps({
  student: Object
})
</script>

<style scoped>
.card {
  background: white;
  border-radius: 12px;
  padding: 14px 20px;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.05);
  display: flex;
  justify-content: space-between;
  align-items: center;
  transition: transform 0.2s;
}
.card:hover {
  transform: scale(1.02);
}

.info {
  text-align: left;
}

.name {
  font-weight: 600;
  margin-bottom: 4px;
}

.age {
  color: #4b5563;
  font-size: 14px;
}

.remove-btn {
  background: none;
  border: none;
  color: #ef4444;
  font-size: 20px;
  cursor: pointer;
  transition: color 0.2s;
}
.remove-btn:hover {
  color: #b91c1c;
}
</style>
