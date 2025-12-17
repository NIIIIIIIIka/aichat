<template>
  <div
    class="min-h-screen bg-gradient-to-br from-sky-100 via-indigo-50 to-emerald-50
           flex"
  >
    <!-- 左侧 Sidebar -->
    <aside
      class="w-64 bg-white/80 backdrop-blur-md border-r border-indigo-100
             flex flex-col p-4 shadow-lg"
    >
      <div class="flex items-center gap-3 mb-6 px-2">
        <div
          class="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-600
                 flex items-center justify-center shadow-md"
        >
          <span class="text-white font-bold text-sm">AI</span>
        </div>
        <h2 class="text-lg font-bold text-gray-800">对话记录</h2>
      </div>

      <div v-if="chatRooms.length === 0" class="text-gray-400 px-3 py-2 text-sm">
        暂无记录
      </div>

      <div
        v-for="room in chatRooms"
        :key="room.id"
        @click="selectRoom(room.id)"
        :class="[
          'cursor-pointer px-4 py-3 rounded-2xl mb-2 transition-all duration-300 flex items-center gap-3 group',
          selectedRoomId === room.id
            ? 'bg-gradient-to-r from-indigo-500 to-emerald-500 text-white shadow-lg'
            : 'hover:bg-indigo-50 text-gray-700'
        ]"
      >
        <div
          :class="[
            'w-8 h-8 rounded-lg flex items-center justify-center',
            selectedRoomId === room.id
              ? 'bg-white/20'
              : 'bg-indigo-100 group-hover:bg-indigo-200'
          ]"
        >

        </div>
        <span class="font-medium">房间 {{ room.id }}</span>
      </div>
    </aside>

    <!-- 右侧聊天区 -->
    <main class="flex-1 flex flex-col max-w-5xl mx-auto w-full p-4">
      <!-- 头部 -->
      <div class="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl p-6 border from-emerald-500 mb-4">
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-3">
            <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center shadow-lg">
              <span class="text-white font-bold text-xl">AI</span>
            </div>
            <div>
              <h1 class="text-2xl font-bold text-gray-800">
                脑筋急转弯挑战
              </h1>
              <p class="text-gray-600 mt-1">与AI进行趣味问答，挑战你的思维极限</p>
            </div>
          </div>
          <div class="px-4 py-2 bg-gradient-to-r from-blue-100 to-indigo-100 rounded-xl border border-blue-200">
            <span class="text-sm text-gray-600">房间号:</span>
            <span class="ml-2 font-bold text-blue-600">{{ selectedRoomId }}</span>
          </div>
        </div>
      </div>

      <!-- 消息列表 -->
      <section
        ref="chatContainer"
        class="flex-1 bg-white/80 backdrop-blur-md rounded-2xl shadow-lg
               overflow-y-auto p-5 border border-indigo-100 mb-4"
      >
        <div
          v-for="(msg, idx) in messages"
          :key="idx"
          class="mb-5 animate-fade-in"
        >
          <!-- AI 消息 -->
          <div v-if="msg.role === 'ai'" class="flex items-start gap-3">
            <div
              class="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-emerald-600
                     flex items-center justify-center flex-shrink-0 shadow"
            >
              <span class="text-white font-bold">AI</span>
            </div>
            <div
              class="bg-gradient-to-r from-indigo-50 to-emerald-50 rounded-2xl rounded-tl-none
                     px-5 py-3 max-w-2xl border border-indigo-100 shadow-sm"
            >
              <p class="text-gray-800">{{ msg.content }}</p>
            </div>
          </div>

          <!-- 用户消息 -->
          <div v-else class="flex items-start gap-3 justify-end">
            <div
              class="bg-gradient-to-r from-indigo-500 to-emerald-500 rounded-2xl rounded-tr-none
                     px-5 py-3 max-w-2xl shadow"
            >
              <p class="text-white">{{ msg.content }}</p>
            </div>
            <div
              class="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-600 to-emerald-700
                     flex items-center justify-center flex-shrink-0 shadow"
            >
              <span class="text-white font-bold">我</span>
            </div>
          </div>
        </div>

        <!-- 加载中 -->
        <div v-if="loading" class="flex items-start gap-3 animate-pulse">
          <div
            class="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600
                   flex items-center justify-center flex-shrink-0 shadow"
          >
            <span class="text-white font-bold">AI</span>
          </div>
          <div
            class="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-2xl rounded-tl-none
                   px-5 py-3"
          >
            <div class="flex items-center gap-2">
              <div class="w-2 h-2 bg-indigo-400 rounded-full animate-bounce"></div>
              <div class="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style="animation-delay: 0.2s"></div>
              <div class="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style="animation-delay: 0.4s"></div>
            </div>
          </div>
        </div>
      </section>

      <!-- 底部输入区 -->
      <footer
        class="bg-white/80 backdrop-blur-md rounded-2xl shadow-lg p-5
               border border-indigo-100"
      >
        <div class="flex gap-3 mb-4">
          <button
            @click="startGame"
            :disabled="gameStarted"
            :class="[
              'px-6 py-3 rounded-xl font-medium shadow-md transition-all',
              gameStarted
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed border border-gray-200'
                : 'bg-gradient-to-r from-green-500 to-emerald-500 text-white hover:from-green-600 hover:to-emerald-600 hover:shadow-lg'
            ]"
          >
            开始游戏
          </button>
          <button
            @click="endGame"
            :disabled="gameEnded"
            :class="[
              'px-6 py-3 rounded-xl font-medium shadow-md transition-all',
              gameEnded
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed border border-gray-200'
                : 'bg-gradient-to-r from-red-400 to-pink-500 text-white hover:from-red-500 hover:to-pink-600 hover:shadow-lg'
            ]"
          >
            结束游戏
          </button>
        </div>

        <div class="flex gap-3">
          <input
            v-model="userInput"
            @keyup.enter="sendMessage"
            type="text"
            placeholder="输入你的回答..."
            class="flex-1 px-4 py-3 border-2 border-indigo-100 rounded-xl
                   focus:outline-none focus:border-indigo-400 focus:ring-2
                   focus:ring-indigo-200 bg-white/50 transition-all"
          />
          <button
            @click="sendMessage"
            :disabled="!userInput.trim() || loading"
            :class="[
              'px-8 py-3 rounded-xl font-medium shadow-md transition-all',
              !userInput.trim() || loading
                ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                : 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white hover:from-indigo-600 hover:to-purple-600 hover:shadow-lg'
            ]"
          >
            发送
          </button>
        </div>
      </footer>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, nextTick } from 'vue'
import { useRoute } from 'vue-router'

interface Message {
  role: 'ai' | 'user'
  content: string
}
interface ChatRoom {
  id: number
  messages: Message[]
}

const route = useRoute()
const selectedRoomId = ref<number>(Number(route.params.roomId) || 1)
const messages = ref<Message[]>([])
const userInput = ref('')
const loading = ref(false)
const gameStarted = ref(false)
const gameEnded = ref(false)
const chatContainer = ref<HTMLElement | null>(null)
const chatRooms = ref<ChatRoom[]>([])

/* ---------- 工具 ---------- */
const scrollToBottom = () =>
  nextTick(() => {
    if (chatContainer.value) {
      chatContainer.value.scrollTop = chatContainer.value.scrollHeight
    }
  })

/* ---------- 本地存储 ---------- */
const loadRooms = () => {
  const data = localStorage.getItem('chatRooms')
  if (data) chatRooms.value = JSON.parse(data)
}
const saveRoomMessages = (roomId: number, msgs: Message[]) => {
  const room = chatRooms.value.find(r => r.id === roomId)
  if (room) room.messages = msgs
  else chatRooms.value.push({ id: roomId, messages: msgs })
  localStorage.setItem('chatRooms', JSON.stringify(chatRooms.value))
}
const selectRoom = (roomId: number) => {
  selectedRoomId.value = roomId
  const room = chatRooms.value.find(r => r.id === roomId)
  messages.value = room ? [...room.messages] : []
  scrollToBottom()
}

/* ---------- API ---------- */
const chatApi = {
  sendMessage: async (roomId: number, userPrompt: string): Promise<string> => {
    const url = `http://localhost:8080/${roomId}/chat?userPrompt=${encodeURIComponent(userPrompt)}`
    const res = await fetch(url, { method: 'POST', credentials: 'include' })
    return res.text()
  }
}

/* ---------- 消息 & 游戏 ---------- */
const sendMessage = async () => {
  if (!userInput.value.trim() || loading.value) return
  const userMessage = userInput.value.trim()
  messages.value.push({ role: 'user', content: userMessage })
  userInput.value = ''
  loading.value = true
  scrollToBottom()
  try {
    const reply = await chatApi.sendMessage(selectedRoomId.value, userMessage)
    messages.value.push({ role: 'ai', content: reply })
    saveRoomMessages(selectedRoomId.value, messages.value)
    if (reply.includes('游戏已结束')) gameEnded.value = true
  } catch (e) {
    messages.value.push({ role: 'ai', content: '抱歉，发送消息失败，请稍后再试。' })
  } finally {
    loading.value = false
    scrollToBottom()
  }
}

const startGame = async () => {
  if (gameStarted.value) return
  gameStarted.value = true
  loading.value = true
  try {
    const reply = await chatApi.sendMessage(selectedRoomId.value, '开始')
    messages.value.push({ role: 'ai', content: reply })
    saveRoomMessages(selectedRoomId.value, messages.value)
  } catch (e) {
    messages.value.push({ role: 'ai', content: '开始游戏失败，请稍后再试。' })
  } finally {
    loading.value = false
    scrollToBottom()
  }
}

const endGame = async () => {
  if (gameEnded.value) return
  loading.value = true
  try {
    const reply = await chatApi.sendMessage(selectedRoomId.value, '结束')
    messages.value.push({ role: 'user', content: '结束' })
    messages.value.push({ role: 'ai', content: reply })
    saveRoomMessages(selectedRoomId.value, messages.value)
    if (reply.includes('游戏已结束')) gameEnded.value = true
  } finally {
    loading.value = false
    scrollToBottom()
  }
}

onMounted(() => {
  loadRooms()
  selectRoom(selectedRoomId.value)
})
</script>

<style>
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
.animate-fade-in {
  animation: fadeIn 0.3s ease-out;
}
::-webkit-scrollbar {
  width: 6px;
}
::-webkit-scrollbar-track {
  background: rgba(69, 12, 21, 0.08);
  border-radius: 10px;
}
::-webkit-scrollbar-thumb {
  background: linear-gradient(to bottom, #6366f1, #8b5cf6);
  border-radius: 10px;
}
::-webkit-scrollbar-thumb:hover {
  background: linear-gradient(to bottom, #4f46e5, #7c3aed);
}
</style>