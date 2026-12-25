<script setup>
import { ref } from 'vue';
import { observations } from '@/data/ecology';
import FieldNotes from '@/components/FieldNotes.vue';
import { useI18n } from '@/stores/i18n';

const i18n = useI18n();
const t = (zh, en) => i18n.isEn ? en : zh;
const point = ref(observations[0]);
</script>

<template>
  <section class="walk" :aria-label="t('林间观察', 'Woodland walk')">
    <div class="picture">
      <img src="/images/ecology/valley.webp" width="2172" height="724"
        srcset="/images/ecology/valley-small.webp 1260w, /images/ecology/valley.webp 2172w"
        sizes="(max-width: 700px) 150vw, (max-width: 1240px) 100vw, 1144px"
        :alt="t('白鹭飞过林间溪流，梅花鹿站在岸边。','Egrets fly over a woodland stream as a sika deer stands on the bank.')" />
      <button v-for="item in observations" :key="item.id" :aria-label="t(...item.title)"
        :style="{left:item.x+'%', top:item.y+'%'}" :aria-pressed="point.id===item.id" @click="point=item">
        <span aria-hidden="true">+</span>
      </button>
    </div>
    <div class="caption" aria-live="polite">
      <h2>{{ t(...point.title) }}</h2>
      <p>{{ t(...point.text) }}</p>
    </div>
  </section>
  <FieldNotes />
</template>

<style scoped>
.walk { position: relative; overflow: hidden; border-radius: 16px; margin-bottom: 28px; background: var(--cream); }
.picture { position: relative; }
img { width: 100%; height: auto; }
button { position: absolute; transform: translate(-50%,-50%); display: grid; place-items: center; background: none; border: 0; padding: 0; width: 44px; height: 44px; cursor: pointer; }
span { width: 30px; height: 30px; font: 23px/30px sans-serif; border-radius: 50%; background: var(--cream); box-shadow: 0 0 0 6px #ffffff60, 0 0 0 7px #ffffffd6, 0 2px 9px #16362768; }
button[aria-pressed=true] span, button:hover span { background: var(--pine); color: white; }
.caption { position: absolute; top: 0; bottom: 0; left: 0; display: flex; flex-direction: column; justify-content: center; width: 39%; padding: 4% 8% 4% 4%; background: linear-gradient(90deg,#fff8e8e0 70%,transparent); }
h2 { font-size: clamp(26px, 2.5vw, 38px); margin-bottom: 12px; }
@media(max-width: 820px) {
  .picture { width: 150%; margin-left: -50%; }
  .caption { position: static; width: auto; padding: 20px; }
}
</style>
