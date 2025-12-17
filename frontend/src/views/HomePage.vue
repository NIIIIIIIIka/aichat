<template>
  <div
    class="min-h-screen bg-gradient-to-br from-green-100 via-emerald-50 to-teal-50
           flex items-center justify-center p-4"
  >
    <div class="text-center">
      <h1
        class="text-5xl md:text-7xl font-extrabold bg-clip-text text-transparent
               bg-gradient-to-r from-emerald-600 to-teal-600 mb-10"
      >
        AI 脑筋急转弯
      </h1>
      <button
  @click="startGame"
  class="px-14 py-5 text-2xl font-semibold text-white
         bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full
         shadow-xl
         hover:from-emerald-600 hover:to-teal-600
         transition-all duration-300 ease-out"
>
  开始游戏
</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()

const startGame = () => {
  const roomId = Math.floor(Math.random() * 1000000)
  router.push(`/chat/${roomId}`)
}
</script>