<template>
  <div class="max-w-md mx-auto py-12">
    <div class="flex flex-col items-stretch gap-6">
      <template v-for="(student, idx) in students" :key="student.name">
        <div class="flex items-center gap-3">
          <img
            :src="avatarUrl(student.name)"
            :alt="`${student.name} avatar`"
            class="w-14 h-14 rounded-full object-cover bg-gray-200"
            loading="lazy"
          />
          <div class="flex-1">
            <label :for="`hours-old-${idx}`" class="block text-xl uppercase font-semibold text-gray-600">{{ student.name }} is</label>
            <div class="flex items-baseline gap-2">
              <NumericInput
                v-model="student.age"
                :name="`hours-old-${idx}`"
                :id="`hours-old-${idx}`"
                placeholder="0"
              />
              <div class="text">hours old</div>
            </div>
          </div>
        </div>
        <div v-if="idx < students.length - 1" class="flex justify-start -my-2 ms-4">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" class="w-6 h-6 text-gray-400">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 4v13m0 0l-4-4m4 4l4-4"/>
          </svg>
        </div>
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
import NumericInput from '@/components/NumericInput.vue'

function avatarUrl(name: string) {
  // picsum feat seed for stable image
  const seed = encodeURIComponent(name)
  return `https://picsum.photos/seed/${seed}/56`
}

const students = [{
  name: 'Hugh',
  age: '7' as string | null,
  image: null as string | null,
}, {
  name: 'John',
  age: '100' as string | null,
  image: null as string | null,
}, {
  name: 'Jane',
  age: '1000000' as string | null,
  image: null as string | null,
}]
</script>

<style></style>
