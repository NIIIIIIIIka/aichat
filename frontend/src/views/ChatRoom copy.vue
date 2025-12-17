<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 flex">
    <!-- 左侧 Sidebar -->
    <div class="w-64 bg-white/90 backdrop-blur-sm shadow-xl flex flex-col p-4 overflow-y-auto border-r border-blue-100">
      <div class="flex items-center gap-2 mb-6 px-2">
        <div class="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
          <span class="text-white font-bold text-sm">AI</span>
        </div>
        <h2 class="text-xl font-bold text-gray-800">对话记录</h2>
      </div>
      
      <div v-if="chatRooms.length === 0" class="text-gray-400 px-4 py-3 text-sm">暂无记录</div>
      <div
        v-for="room in chatRooms"
        :key="room.id"
        @click="selectRoom(room.id)"
        :class="[
          'cursor-pointer px-4 py-3 rounded-xl mb-2 transition-all duration-300 flex items-center gap-3 group',
          selectedRoomId === room.id
            ? 'bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow-lg shadow-blue-200 transform scale-[1.02]'
            : 'hover:bg-blue-50/80 text-gray-700 hover:shadow-md'
        ]"
      >
        <div :class="[
          'w-8 h-8 rounded-lg flex items-center justify-center transition-all',
          selectedRoomId === room.id 
            ? 'bg-white/20' 
            : 'bg-blue-100 group-hover:bg-blue-200'
        ]">
          <span :class="[
            'font-medium text-sm',
            selectedRoomId === room.id ? 'text-white' : 'text-blue-600'
          ]">
            {{ room.id }}
          </span>
        </div>
        <span class="font-medium">房间 {{ room.id }}</span>
      </div>
      <!-- <button
        @click="clearHistory"
        class="mt-auto px-4 py-3 bg-gradient-to-r from-red-400 to-red-500 text-white rounded-xl hover:from-red-500 hover:to-red-600 transition-all duration-300 shadow hover:shadow-lg"
      >
        清空历史
      </button> -->
    </div>

    <!-- 右侧聊天主区域 -->
    <div class="flex-1 flex flex-col max-w-6xl mx-auto w-full p-4">
      <!-- 头部 -->
      <div class="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl p-6 border border-emerald-100 mb-4">
  <div class="flex items-center justify-between">
    <div class="flex items-center gap-3">
      <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-lg">
        <span class="text-white font-bold text-xl">AI</span>
      </div>
      <div>
        <h1 class="text-2xl font-bold text-gray-800">脑筋急转弯挑战</h1>
        <p class="text-gray-600 mt-1">与AI进行趣味问答，挑战你的思维极限</p>
      </div>
    </div>
    <div class="px-4 py-2 bg-gradient-to-r from-emerald-100 to-teal-100 rounded-xl border border-emerald-200">
      <span class="text-sm text-gray-600">房间:</span>
      <span class="ml-2 font-bold text-emerald-600">{{ selectedRoomId }}</span>
    </div>
  </div>
</div>

      <!-- 聊天区 -->
      <div class="flex-1 bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl overflow-y-auto p-6 border border-blue-100" ref="chatContainer">
        <div v-for="(message, index) in messages" :key="index" class="mb-6 animate-fade-in">
          <div v-if="message.role === 'ai'" class="flex items-start gap-3">
            <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center flex-shrink-0 shadow-md">
              <span class="text-white font-bold">AI</span>
            </div>
            <div class="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl rounded-tl-none px-5 py-3 max-w-2xl border border-blue-100 shadow-sm">
              <p class="text-gray-800">{{ message.content }}</p>
            </div>
          </div>

          <div v-else class="flex items-start gap-3 justify-end">
            <div class="bg-gradient-to-r from-blue-500 to-indigo-500 rounded-2xl rounded-tr-none px-5 py-3 max-w-2xl shadow-md">
              <p class="text-white">{{ message.content }}</p>
            </div>
            <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center flex-shrink-0 shadow-md">
              <span class="text-white font-bold">我</span>
            </div>
          </div>
        </div>

        <div v-if="loading" class="flex items-start gap-3 animate-pulse">
          <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center flex-shrink-0 shadow-md">
            <span class="text-white font-bold">AI</span>
          </div>
          <div class="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl rounded-tl-none px-5 py-3">
            <div class="flex items-center gap-2">
              <div class="w-2 h-2 bg-blue-400 rounded-full animate-bounce"></div>
              <div class="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style="animation-delay: 0.2s"></div>
              <div class="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style="animation-delay: 0.4s"></div>
            </div>
          </div>
        </div>
      </div>

      <!-- 底部输入区 -->
      <div class="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl p-6 border border-blue-100 mt-4">
        <div class="flex gap-3 mb-4">
          <button
            @click="startGame"
            :disabled="gameStarted"
            :class="[
              'px-6 py-3 rounded-xl font-medium transition-all duration-300 shadow-md',
              gameStarted
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed border border-gray-200'
                : 'bg-gradient-to-r from-green-500 to-emerald-500 text-white hover:from-green-600 hover:to-emerald-600 hover:shadow-lg transform hover:-translate-y-0.5'
            ]"
          >
            开始游戏
          </button>
          <button
            @click="endGame"
            :disabled="gameEnded"
            :class="[
              'px-6 py-3 rounded-xl font-medium transition-all duration-300 shadow-md',
              gameEnded
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed border border-gray-200'
                : 'bg-gradient-to-r from-red-400 to-pink-500 text-white hover:from-red-500 hover:to-pink-600 hover:shadow-lg transform hover:-translate-y-0.5'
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
            class="flex-1 px-4 py-3 border-2 border-blue-100 rounded-xl focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-200 focus:ring-opacity-50 transition-all duration-300 bg-white/50"
          />
          <button
            @click="sendMessage"
            :disabled="!userInput.trim() || loading"
            :class="[
              'px-8 py-3 rounded-xl font-medium transition-all duration-300 shadow-md',
              !userInput.trim() || loading
                ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                : 'bg-gradient-to-r from-blue-500 to-indigo-500 text-white hover:from-blue-600 hover:to-indigo-600 hover:shadow-lg transform hover:-translate-y-0.5'
            ]"
          >
            发送
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, nextTick } from 'vue';
import { useRoute } from 'vue-router';

interface Message {
  role: 'ai' | 'user';
  content: string;
}

interface ChatRoom {
  id: number;
  messages: Message[];
}

// -----------------------------
// 状态变量
// -----------------------------
const route = useRoute();
const selectedRoomId = ref<number>(Number(route.params.roomId) || 1);
const messages = ref<Message[]>([]);
const userInput = ref('');
const loading = ref(false);
const gameStarted = ref(false);
const gameEnded = ref(false);
const chatContainer = ref<HTMLElement | null>(null);
const chatRooms = ref<ChatRoom[]>([]);

// -----------------------------
// 工具函数
// -----------------------------
const scrollToBottom = () => {
  nextTick(() => {
    if (chatContainer.value) {
      chatContainer.value.scrollTop = chatContainer.value.scrollHeight;
    }
  });
};

// -----------------------------
// 本地存储管理
// -----------------------------
const loadRooms = () => {
  const data = localStorage.getItem('chatRooms');
  if (data) {
    chatRooms.value = JSON.parse(data);
  }
};

const saveRoomMessages = (roomId: number, msgs: Message[]) => {
  const room = chatRooms.value.find(r => r.id === roomId);
  if (room) {
    room.messages = msgs;
  } else {
    chatRooms.value.push({ id: roomId, messages: msgs });
  }
  localStorage.setItem('chatRooms', JSON.stringify(chatRooms.value));
};

const selectRoom = (roomId: number) => {
  selectedRoomId.value = roomId;
  const room = chatRooms.value.find(r => r.id === roomId);
  messages.value = room ? [...room.messages] : [];
  scrollToBottom();
};

// const clearHistory = () => {
//   localStorage.removeItem('chatRooms');
//   chatRooms.value = [];
//   messages.value = [];
// };

// -----------------------------
// API 调用
// -----------------------------
const chatApi = {
  sendMessage: async (roomId: number, userPrompt: string): Promise<string> => {
    const url = `http://localhost:8080/${roomId}/chat?userPrompt=${encodeURIComponent(userPrompt)}`;
    
    const res = await fetch(url, { 
      method: 'POST',
      credentials: 'include'
    });
    
    return res.text();
  },
};

// -----------------------------
// 消息发送
// -----------------------------
const sendMessage = async () => {
  if (!userInput.value.trim() || loading.value) return;

  const userMessage = userInput.value.trim();
  messages.value.push({ role: 'user', content: userMessage });
  userInput.value = '';
  loading.value = true;
  scrollToBottom();

  try {
    const response = await chatApi.sendMessage(selectedRoomId.value, userMessage);
    messages.value.push({ role: 'ai', content: response });

    saveRoomMessages(selectedRoomId.value, messages.value);

    if (response.includes('游戏已结束')) gameEnded.value = true;

    scrollToBottom();
  } catch (error) {
    console.error('发送消息失败:', error);
    messages.value.push({ role: 'ai', content: '抱歉，发送消息失败，请稍后再试。' });
  } finally {
    loading.value = false;
  }
};

// -----------------------------
// 游戏控制
// -----------------------------
const startGame = async () => {
  if (gameStarted.value) return;

  gameStarted.value = true;
  loading.value = true;

  try {
    const response = await chatApi.sendMessage(selectedRoomId.value, '开始');
    messages.value.push({ role: 'ai', content: response });
    saveRoomMessages(selectedRoomId.value, messages.value);
    scrollToBottom();
  } catch (error) {
    console.error('开始游戏失败:', error);
    messages.value.push({ role: 'ai', content: '抱歉，开始游戏失败，请稍后再试。' });
  } finally {
    loading.value = false;
  }
};

const endGame = async () => {
  if (gameEnded.value) return;

  loading.value = true;

  try {
    const response = await chatApi.sendMessage(selectedRoomId.value, '结束');
    messages.value.push({ role: 'user', content: '结束' });
    messages.value.push({ role: 'ai', content: response });
    saveRoomMessages(selectedRoomId.value, messages.value);

    if (response.includes('游戏已结束')) gameEnded.value = true;
    scrollToBottom();
  } catch (error) {
    console.error('结束游戏失败:', error);
  } finally {
    loading.value = false;
  }
};

// -----------------------------
// 初始化
// -----------------------------
onMounted(() => {
  loadRooms();
  selectRoom(selectedRoomId.value);
});
</script>

<style>
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-in {
  animation: fadeIn 0.3s ease-out;
}

/* 自定义滚动条 */
::-webkit-scrollbar {
  width: 6px;
}

::-webkit-scrollbar-track {
  background: rgba(59, 130, 246, 0.1);
  border-radius: 10px;
}

::-webkit-scrollbar-thumb {
  background: linear-gradient(to bottom, #10b981, #14b8a6);
  border-radius: 10px;
}

::-webkit-scrollbar-thumb:hover {
  background: linear-gradient(to bottom, #059669, #0d9488);
}

</style>