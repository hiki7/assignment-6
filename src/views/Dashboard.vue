<template>
  <div class="app">
    <h1>🎓 Student Dashboard</h1>

    <button class="add-btn" @click="toggleForm">
      Add Student
    </button>

    <transition name="fade">
      <AddStudentForm
        v-if="showForm"
        @add-student="addStudent"
      />
    </transition>

    <div class="filters">
      <RouterLink
        to="/"
        class="filter-btn"
        :class="{ active: props.filter === 'all' }"
      >
        All
      </RouterLink>

      <RouterLink
        to="/under-21"
        class="filter-btn"
        :class="{ active: props.filter === 'under21' }"
      >
        Under 21
      </RouterLink>

      <RouterLink
        to="/over-21"
        class="filter-btn"
        :class="{ active: props.filter === 'over21' }"
      >
        Over 21
      </RouterLink>
    </div>

    <StudentList
      :students="filteredStudents"
      @remove-student="removeStudent"
    />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { RouterLink } from 'vue-router'
import StudentList from '../components/StudentList.vue'
import AddStudentForm from '../components/AddStudentForm.vue'

const props = defineProps({
  filter: {
    type: String,
    default: 'all',
  },
})

const students = ref([
  { id: 1, name: 'Alice Johnson', age: 21 },
  { id: 2, name: 'Michael Smith', age: 22 },
])

const showForm = ref(false)

const toggleForm = () => (showForm.value = !showForm.value)

const addStudent = (student) => {
  students.value.push({ id: Date.now(), ...student })
  showForm.value = false
}

const removeStudent = (id) => {
  students.value = students.value.filter((s) => s.id !== id)
}

const filteredStudents = computed(() => {
  if (props.filter === 'under21') {
    return students.value.filter((s) => s.age < 21)
  }
  if (props.filter === 'over21') {
    return students.value.filter((s) => s.age >= 21)
  }
  return students.value
})
</script>

<style scoped>
.app {
  width: 100%;
  max-width: 1100px;
  margin: 0 auto;
  text-align: center;
  font-family: 'Inter', system-ui, -apple-system, BlinkMacSystemFont, sans-serif;
  background: #f9fafb;
  border-radius: 24px;
  padding: 36px 40px 40px;
  box-shadow: 0 20px 60px rgba(15, 23, 42, 0.08);
}

h1 {
  color: #111827;
  margin-bottom: 24px;
  font-size: 32px;
  font-weight: 700;
}

.add-btn {
  background: #4f46e5;
  color: white;
  border: none;
  border-radius: 999px;
  padding: 10px 20px;
  cursor: pointer;
  font-weight: 600;
  margin-bottom: 20px;
  box-shadow: 0 10px 25px rgba(79, 70, 229, 0.35);
  transition: transform 0.15s ease, box-shadow 0.15s ease, background 0.15s ease;
}
.add-btn:hover {
  background: #4338ca;
  transform: translateY(-1px);
  box-shadow: 0 14px 30px rgba(79, 70, 229, 0.45);
}

.filters {
  margin: 4px 0 20px;
  display: flex;
  justify-content: center;
  gap: 8px;
}

.filter-btn {
  border-radius: 999px;
  border: 1px solid #e5e7eb;
  padding: 6px 14px;
  background: white;
  cursor: pointer;
  font-size: 13px;
  font-weight: 500;
  color: #4b5563;
  transition: background 0.15s ease, color 0.15s ease,
    box-shadow 0.15s ease, border-color 0.15s ease;

  text-decoration: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.filter-btn:hover {
  background: #eef2ff;
  border-color: #4f46e5;
  color: #312e81;
}
.filter-btn.active {
  background: #4f46e5;
  border-color: #4f46e5;
  color: white;
  box-shadow: 0 10px 25px rgba(79, 70, 229, 0.35);
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.4s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
