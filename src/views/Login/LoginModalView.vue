<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

// dummy user
const users = [{ email: 'admin@menly.com', password: '123456' }]

const email = ref('')
const password = ref('')
const errorMsg = ref('')
const isLoading = ref(false)

const emit = defineEmits(['close'])

const handleLogin = () => {
  errorMsg.value = ''
  isLoading.value = true

  setTimeout(() => {
    const found = users.find((u) => u.email === email.value && u.password === password.value)

    if (found) {
      localStorage.setItem('isLoggedIn', 'true')
      localStorage.setItem('userEmail', email.value)
      emit('close')
      router.push('/')
    } else {
      errorMsg.value = 'Email atau password salah!'
    }

    isLoading.value = false
  }, 800) // simulasi loading
}

const closeModal = () => {
  emit('close')
}
</script>

<template>
  <div class="modal-overlay" @click.self="closeModal">
    <div class="modal">
      <button class="close-btn" @click="closeModal">✕</button>

      <div class="modal-header">
        <h2>MENLY</h2>
        <p>Masuk ke akun kamu</p>
      </div>

      <div class="form">
        <div class="input-group">
          <label>Email</label>
          <input v-model="email" type="email" placeholder="admin@menly.com" />
        </div>

        <div class="input-group">
          <label>Password</label>
          <input v-model="password" type="password" placeholder="••••••••" />
        </div>

        <p v-if="errorMsg" class="error">{{ errorMsg }}</p>

        <button class="btn-login" @click="handleLogin" :disabled="isLoading">
          {{ isLoading ? 'Memproses...' : 'Masuk' }}
        </button>

        <p class="hint">Hint: <strong>admin@menly.com</strong> / <strong>123456</strong></p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.4);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 999;
  animation: fadeIn 0.3s ease;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.modal {
  background: white;
  border-radius: 24px;
  padding: 3rem 2.5rem;
  width: 420px;
  position: relative;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
  animation: slideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

@keyframes slideUp {
  from { transform: translateY(30px) scale(0.95); opacity: 0; }
  to { transform: translateY(0) scale(1); opacity: 1; }
}

.close-btn {
  position: absolute;
  top: 1.5rem;
  right: 1.5rem;
  background: #f4f4f5;
  color: #71717a;
  border: none;
  border-radius: 50%;
  width: 36px;
  height: 36px;
  cursor: pointer;
  font-size: 1.2rem;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
}

.close-btn:hover {
  background: #e4e4e7;
  color: #111;
  transform: rotate(90deg);
}

.modal-header {
  text-align: center;
  margin-bottom: 2.5rem;
}

.modal-header h2 {
  font-size: 2.2rem;
  font-weight: 900;
  color: #111;
  margin: 0;
  letter-spacing: -1px;
}

.modal-header p {
  color: #71717a;
  font-size: 0.95rem;
  margin: 0.5rem 0 0;
}

.input-group {
  margin-bottom: 1.5rem;
}

.input-group label {
  display: block;
  font-size: 0.85rem;
  font-weight: 600;
  color: #3f3f46;
  margin-bottom: 0.5rem;
}

.input-group input {
  width: 100%;
  padding: 1rem 1.2rem;
  background: #fafafa;
  border: 2px solid #e4e4e7;
  border-radius: 12px;
  font-size: 1rem;
  color: #111;
  outline: none;
  transition: all 0.3s ease;
  box-sizing: border-box;
}

.input-group input:focus {
  background: #fff;
  border-color: #111;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
}

.input-group input::placeholder {
  color: #a1a1aa;
}

.error {
  color: #ef4444;
  font-size: 0.85rem;
  font-weight: 500;
  margin-bottom: 1.5rem;
  text-align: center;
  background: #fef2f2;
  padding: 0.8rem;
  border-radius: 8px;
}

.btn-login {
  width: 100%;
  padding: 1rem;
  background: #111;
  color: white;
  border: none;
  border-radius: 12px;
  font-size: 1rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 14px 0 rgba(0, 0, 0, 0.2);
}

.btn-login:hover:not(:disabled) {
  background: #27272a;
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.2);
}

.btn-login:active:not(:disabled) {
  transform: translateY(0);
}

.btn-login:disabled {
  background: #a1a1aa;
  box-shadow: none;
  cursor: not-allowed;
}

.hint {
  text-align: center;
  font-size: 0.85rem;
  color: #a1a1aa;
  margin-top: 1.5rem;
}

.hint strong {
  color: #71717a;
}
</style>
