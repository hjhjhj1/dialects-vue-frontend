<template>
  <div class="words-page">
      <h2 class="page-title">詞彙與語法</h2>

      <div class="words-grid">
        <button class="word-btn" @click="handleYuBaoVocabulary">
          <div class="word-icon">📖</div>
          <div class="word-name">語保詞彙</div>
          <div class="word-desc">語保1000詞表</div>
        </button>

        <button class="word-btn" @click="handleYuBaoGrammar">
          <div class="word-icon">🗣️</div>
          <div class="word-name">語保語法</div>
          <div class="word-desc">語保50條句子語法資料</div>
        </button>

        <button class="word-btn" @click="handleYcSpoken">
          <div class="word-icon">💬</div>
          <div class="word-name">陽春口語詞</div>
          <div class="word-desc">廣東陽春口語單字詞表</div>
        </button>

      </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

const handleYcSpoken = () => {
  router.push('/explore?page=ycSpoken')
};

const handleYuBaoVocabulary = () => {
  router.push('/explore?page=YuBao&sub=vocabulary')
};

const handleYuBaoGrammar = () => {
  router.push('/explore?page=YuBao&sub=grammar')
};
</script>

<style scoped>
.words-page {
  min-width: 80dvw;
  display: flex;
  justify-content: center;
  flex-direction: column;
  align-items: center;
  padding: 20px;
  min-height: 70dvh;
}

.page-title {
  margin: 0 0 40px 0;
  font-size: 28px;
  font-weight: 700;
  color: var(--text-primary);
  text-align: center;
}

.words-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 24px;
  width: 100%;
}

.word-btn {
  padding: 24px 16px;
  border: 2px solid var(--glass-border);
  border-radius: 20px;
  background: var(--glass-gradient);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  box-shadow: var(--shadow-sm);
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  text-align: center;
}

.word-btn:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-md);
  background: var(--glass-gradient-hover);
  border-color: var(--glass-border-active);
}

.word-btn:active {
  transform: translateY(-2px);
}

.word-icon {
  font-size: 48px;
  line-height: 1;
}

.word-name {
  font-size: 20px;
  font-weight: 700;
  color: var(--color-primary);
}

.word-desc {
  font-size: 13px;
  color: var(--text-muted);
  line-height: 1.4;
}

/* 移动端适配 */
@media (max-aspect-ratio: 1/1) {
  .page-title {
    font-size: 24px;
    margin-bottom: 15px;
  }

  .words-grid {
    grid-template-columns: 1fr;
    gap: 16px;
  }

  .word-btn {
    padding: 12px 12px;
  }

  .word-icon {
    font-size: 30px;
  }

  .word-name {
    font-size: 18px;
  }

  .word-desc {
    font-size: 12px;
  }
}
</style>
