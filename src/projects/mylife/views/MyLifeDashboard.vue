<script setup>
import { computed, ref } from 'vue'
import LanguageToggle from '@/components/LanguageToggle.vue'
import { direction, language, t } from '../services/locale.js'

const props = defineProps({
  username: {
    type: String,
    required: true,
  },
})

const emit = defineEmits(['logout'])

const dateLabel = computed(() => new Intl.DateTimeFormat(language.value === 'fa' ? 'fa-IR-u-ca-persian' : 'en-US', {
  weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
}).format(new Date()))

const tasks = ref([
  { id: 1, titleKey: 'mylife.sample.task.movement', time: '08:30', done: true },
  { id: 2, titleKey: 'mylife.sample.task.reading', time: '18:00', done: false },
])
const newTaskTitle = ref('')
const selectedMood = ref('')
const gratitudeText = ref('')
const gratitudeEntries = ref([{ key: 'mylife.sample.gratitude' }])

const moods = [
  { value: 'great', emoji: '😊', label: 'mylife.mood.great' },
  { value: 'okay', emoji: '😐', label: 'mylife.mood.okay' },
  { value: 'low', emoji: '😔', label: 'mylife.mood.low' },
]

const addTask = () => {
  const title = newTaskTitle.value.trim()
  if (!title) return

  tasks.value.push({
    id: Date.now(),
    title,
    timeKey: 'mylife.task.untimed',
    done: false,
  })
  newTaskTitle.value = ''
}

const addGratitude = () => {
  const entry = gratitudeText.value.trim()
  if (!entry) return

  gratitudeEntries.value.unshift({ text: entry })
  gratitudeText.value = ''
}
</script>

<template>
  <main id="dashboard" class="mylife" :dir="direction" :lang="language">
    <aside class="sidebar">
      <RouterLink class="brand" to="/mylife" :aria-label="t('mylife.home.label')">mylife<span>.</span></RouterLink>
      <p class="sidebar-caption">{{ t('mylife.caption') }}</p>

      <nav class="side-nav" :aria-label="t('mylife.nav.label')">
        <RouterLink class="nav-link active" :to="{ path: '/mylife', hash: '#dashboard' }"><span>⌂</span> {{ t('mylife.nav.today') }}</RouterLink>
        <RouterLink class="nav-link" :to="{ path: '/mylife', hash: '#goals' }"><span>◎</span> {{ t('mylife.nav.goals') }}</RouterLink>
        <RouterLink class="nav-link" :to="{ path: '/mylife', hash: '#planner' }"><span>▤</span> {{ t('mylife.nav.planner') }}</RouterLink>
        <RouterLink class="nav-link" :to="{ path: '/mylife', hash: '#habits' }"><span>↗</span> {{ t('mylife.nav.habits') }}</RouterLink>
        <RouterLink class="nav-link" :to="{ path: '/mylife', hash: '#reflections' }"><span>♡</span> {{ t('mylife.nav.mood') }}</RouterLink>
        <RouterLink class="nav-link" :to="{ path: '/mylife', hash: '#reading' }"><span>▧</span> {{ t('mylife.nav.reading') }}</RouterLink>
        <RouterLink class="nav-link" :to="{ path: '/mylife', hash: '#reports' }"><span>◷</span> {{ t('mylife.nav.reports') }}</RouterLink>
      </nav>

      <div class="sidebar-note">
        <span class="note-mark">✳</span>
        <p>{{ t('mylife.note') }}</p>
      </div>

      <RouterLink class="home-link" to="/">{{ t('mylife.allProjects') }}</RouterLink>
    </aside>

    <section class="main-content">
      <header class="topbar">
        <div class="date-label">{{ dateLabel }}</div>
        <div class="profile-chip"><LanguageToggle /><span class="avatar">{{ props.username.slice(0, 1).toUpperCase() }}</span><span>{{ props.username }}</span><button class="logout-button" type="button" @click="emit('logout')">{{ t('mylife.logout') }}</button></div>
      </header>

      <div class="content-wrap">
        <section class="welcome">
          <div>
            <p class="eyebrow">{{ t('mylife.eyebrow') }}</p>
            <h1>{{ t('mylife.greeting') }}، {{ props.username }} <span>☀</span></h1>
            <p class="welcome-copy">{{ t('mylife.focus') }}</p>
          </div>
          <div class="day-count"><strong>{{ tasks.filter((task) => task.done).length }}</strong><span>{{ t('mylife.doneOf', { done: tasks.filter((task) => task.done).length, total: tasks.length }) }}</span></div>
        </section>

        <section class="dashboard-grid">
          <article id="planner" class="panel planner-panel">
            <div class="panel-heading">
              <div><p class="eyebrow">{{ t('mylife.planner.eyebrow') }}</p><h2>{{ t('mylife.planner.title') }}</h2></div>
              <span class="soft-icon">☼</span>
            </div>
            <div class="task-list">
              <label v-for="task in tasks" :key="task.id" class="task-row" :class="{ completed: task.done }">
                <input v-model="task.done" type="checkbox" />
                <span class="task-title">{{ task.titleKey ? t(task.titleKey) : task.title }}</span>
                <span class="task-time">{{ task.timeKey ? t(task.timeKey) : task.time }}</span>
              </label>
            </div>
            <form class="add-form" @submit.prevent="addTask">
              <input v-model="newTaskTitle" :aria-label="t('mylife.task.new.aria')" :placeholder="t('mylife.task.new.placeholder')" />
              <button type="submit" :aria-label="t('mylife.task.add')">+</button>
            </form>
          </article>

          <article id="goals" class="panel goals-panel">
            <div class="panel-heading">
              <div><p class="eyebrow">{{ t('mylife.goals.eyebrow') }}</p><h2>{{ t('mylife.goals.title') }}</h2></div>
              <RouterLink class="text-link" :to="{ path: '/mylife', hash: '#reports' }">{{ t('mylife.goals.review') }}</RouterLink>
            </div>
            <div class="goal-item">
              <div class="goal-copy"><span class="goal-dot olive"></span><div><strong>{{ t('mylife.goal.wellness') }}</strong><small>{{ t('mylife.goal.days') }}</small></div><b>60%</b></div>
              <div class="progress-track"><span style="width: 60%"></span></div>
            </div>
            <div class="goal-item">
              <div class="goal-copy"><span class="goal-dot sand"></span><div><strong>{{ t('mylife.goal.learning') }}</strong><small>{{ t('mylife.goal.sessions') }}</small></div><b>35%</b></div>
              <div class="progress-track"><span class="sand-progress" style="width: 35%"></span></div>
            </div>
            <RouterLink class="add-goal" :to="{ path: '/mylife', hash: '#goals' }">{{ t('mylife.goal.add') }}</RouterLink>
          </article>

          <article id="habits" class="panel habits-panel">
            <div class="panel-heading">
              <div><p class="eyebrow">{{ t('mylife.habits.eyebrow') }}</p><h2>{{ t('mylife.habits.title') }}</h2></div>
              <span class="soft-icon">↗</span>
            </div>
            <div class="habit-row"><span class="habit-symbol water">◒</span><div><strong>{{ t('mylife.habit.water') }}</strong><small>{{ t('mylife.habit.glasses') }}</small></div><div class="water-dots" :aria-label="t('mylife.habit.water.aria')"><i v-for="n in 8" :key="n" :class="{ filled: n <= 4 }"></i></div></div>
            <div class="habit-row"><span class="habit-symbol move">↗</span><div><strong>{{ t('mylife.habit.movement') }}</strong><small>{{ t('mylife.habit.minutes') }}</small></div><div class="mini-ring">67%</div></div>
          </article>

          <article id="reflections" class="panel mood-panel">
            <div class="panel-heading">
              <div><p class="eyebrow">{{ t('mylife.mood.eyebrow') }}</p><h2>{{ t('mylife.mood.title') }}</h2></div>
              <span class="soft-icon">♡</span>
            </div>
            <div class="mood-options">
              <button v-for="mood in moods" :key="mood.value" type="button" :class="{ chosen: selectedMood === mood.value }" @click="selectedMood = mood.value">
                <span>{{ mood.emoji }}</span>{{ t(mood.label) }}
              </button>
            </div>
            <p class="mood-hint">{{ t(selectedMood ? 'mylife.mood.saved' : 'mylife.mood.prompt') }}</p>
          </article>

          <article class="panel gratitude-panel">
            <div class="panel-heading">
              <div><p class="eyebrow">{{ t('mylife.gratitude.eyebrow') }}</p><h2>{{ t('mylife.gratitude.title') }}</h2></div>
              <span class="soft-icon">✳</span>
            </div>
            <form class="gratitude-form" @submit.prevent="addGratitude">
              <input v-model="gratitudeText" :aria-label="t('mylife.gratitude.aria')" :placeholder="t('mylife.gratitude.placeholder')" />
              <button type="submit">{{ t('mylife.gratitude.add') }}</button>
            </form>
            <ul class="gratitude-list"><li v-for="(entry, index) in gratitudeEntries" :key="`${entry.key || entry.text}-${index}`">{{ entry.key ? t(entry.key) : entry.text }}</li></ul>
          </article>

          <article id="reading" class="panel reading-panel">
            <div class="panel-heading">
              <div><p class="eyebrow">{{ t('mylife.reading.eyebrow') }}</p><h2>{{ t('mylife.reading.title') }}</h2></div>
              <span class="soft-icon">▧</span>
            </div>
            <div class="book-info"><div class="book-cover">{{ t('mylife.reading.cover') }}</div><div><strong>{{ t('mylife.reading.current') }}</strong><small>{{ t('mylife.reading.empty') }}</small><RouterLink :to="{ path: '/mylife', hash: '#reading' }">{{ t('mylife.reading.link') }}</RouterLink></div></div>
          </article>

          <article id="reports" class="panel reflection-panel">
            <div class="panel-heading">
              <div><p class="eyebrow">{{ t('mylife.report.eyebrow') }}</p><h2>{{ t('mylife.report.title') }}</h2></div>
              <span class="soft-icon">◷</span>
            </div>
            <div class="week-bars" :aria-label="t('mylife.report.aria')">
              <div v-for="(height, index) in [42, 68, 54, 82, 48, 74, 58]" :key="index" class="week-column"><span :style="{ height: `${height}%` }"></span><small>{{ (language === 'fa' ? ['ش', 'ی', 'د', 'س', 'چ', 'پ', 'ج'] : ['M', 'T', 'W', 'T', 'F', 'S', 'S'])[index] }}</small></div>
            </div>
            <p class="report-note">{{ t('mylife.report.note') }}</p>
          </article>
        </section>

        <footer class="prototype-note">{{ t('mylife.prototype') }}</footer>
      </div>
    </section>
  </main>
</template>

<style scoped>
.mylife {
  --ink: #30352c;
  --muted: #85877d;
  --olive: #78815b;
  --olive-dark: #626b48;
  --line: #e9e7df;
  --paper: #fbfaf7;
  display: flex;
  min-height: 100vh;
  background: #f6f5ef;
  color: var(--ink);
  font-family: 'IRANSansWeb', Tahoma, sans-serif;
}

.sidebar {
  position: sticky;
  top: 0;
  display: flex;
  width: 238px;
  height: 100vh;
  flex: 0 0 238px;
  flex-direction: column;
  padding: 29px 18px 20px;
  border-inline-end: 1px solid var(--line);
  background: #fbfaf7;
}

.brand { color: var(--ink); font-family: Georgia, serif; font-size: 25px; font-weight: 600; letter-spacing: -0.06em; text-decoration: none; direction: ltr; width: fit-content; }
.brand span { color: var(--olive); }
.sidebar-caption { margin: 2px 0 34px; color: #a0a197; font-size: 11px; }
.side-nav { display: grid; gap: 5px; }
.nav-link { display: flex; align-items: center; gap: 11px; padding: 11px 12px; border-radius: 8px; color: #77796e; font-size: 12px; text-decoration: none; transition: 150ms ease; }
.nav-link > span { width: 18px; color: #999b8f; font-size: 17px; text-align: center; }
.nav-link:hover, .nav-link.active { background: #eeefe7; color: var(--olive-dark); }
.nav-link.active { font-weight: 600; }
.nav-link.active > span { color: var(--olive); }
.sidebar-note { display: flex; align-items: flex-start; gap: 10px; margin-top: auto; padding: 15px 12px; border: 1px solid var(--line); border-radius: 9px; color: #787a6d; }
.note-mark { color: #a39a70; font-size: 18px; }
.sidebar-note p { margin: 0; font-size: 11px; line-height: 1.9; }
.home-link { margin: 18px 10px 0; color: #95968d; font-size: 11px; text-decoration: none; }
.home-link:hover { color: var(--olive-dark); }

.main-content { min-width: 0; flex: 1; }
.topbar { display: flex; height: 68px; align-items: center; justify-content: space-between; padding: 0 42px; border-bottom: 1px solid var(--line); background: rgba(251, 250, 247, 0.65); }
.date-label { color: #818378; font-size: 11px; }
.profile-chip { display: flex; align-items: center; gap: 9px; color: #72746a; font-size: 11px; }
.logout-button { margin-inline-start: 7px; padding: 5px 9px; border: 1px solid var(--line); border-radius: 6px; background: transparent; color: #85877d; cursor: pointer; font: inherit; font-size: 10px; }
.avatar { display: grid; width: 30px; height: 30px; place-items: center; border: 1px solid #dedfd3; border-radius: 50%; background: #e9eadf; color: var(--olive-dark); font-size: 13px; }
.content-wrap { width: min(100% - 84px, 1080px); margin: 0 auto; padding: 35px 0 20px; }
.welcome { display: flex; align-items: flex-end; justify-content: space-between; margin: 0 0 25px; }
.eyebrow { margin: 0 0 7px; color: #9a9b90; font-size: 10px; }
.welcome h1 { margin: 0; font-size: 27px; font-weight: 500; letter-spacing: -0.04em; }
.welcome h1 span { color: #c0a66b; font-size: 19px; }
.welcome-copy { margin: 5px 0 0; color: #93948b; font-size: 11px; }
.day-count { display: flex; align-items: center; gap: 10px; margin-bottom: 4px; color: #8a8b80; font-size: 10px; }
.day-count strong { color: var(--olive); font-family: Georgia, serif; font-size: 24px; font-weight: 500; }
.dashboard-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
.panel { min-width: 0; padding: 20px; border: 1px solid var(--line); border-radius: 10px; background: var(--paper); }
.panel-heading { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 18px; }
.panel-heading .eyebrow { margin-bottom: 3px; }
.panel h2 { margin: 0; font-size: 15px; font-weight: 600; }
.soft-icon { display: grid; width: 30px; height: 30px; flex: 0 0 30px; place-items: center; border-radius: 9px; background: #f0f0e9; color: var(--olive); font-size: 17px; }
.text-link { color: var(--olive); font-size: 10px; text-decoration: none; }
.task-list { display: grid; gap: 3px; }
.task-row { display: flex; min-height: 42px; align-items: center; gap: 10px; border-bottom: 1px solid #f0eee8; cursor: pointer; }
.task-row input { width: 15px; height: 15px; accent-color: var(--olive); }
.task-title { flex: 1; font-size: 11px; }
.task-row.completed .task-title { color: #a1a297; text-decoration: line-through; }
.task-time { color: #a0a196; font-size: 9px; }
.add-form, .gratitude-form { display: flex; gap: 7px; margin-top: 12px; }
.add-form input, .gratitude-form input { min-width: 0; flex: 1; padding: 9px 11px; border: 1px solid #eeece5; border-radius: 6px; outline: none; background: #fffefa; color: var(--ink); font: inherit; font-size: 10px; }
.add-form input:focus, .gratitude-form input:focus { border-color: #b9bea2; }
.add-form button, .gratitude-form button { width: 35px; border: 0; border-radius: 6px; background: var(--olive); color: white; cursor: pointer; font: inherit; font-size: 17px; }
.gratitude-form button { width: auto; padding: 0 13px; font-size: 10px; }
.goal-item + .goal-item { margin-top: 18px; }
.goal-copy { display: flex; align-items: center; gap: 9px; }
.goal-dot { width: 8px; height: 8px; flex: 0 0 8px; border-radius: 50%; }
.goal-dot.olive { background: #87916a; }
.goal-dot.sand { background: #c3aa7a; }
.goal-copy div { display: grid; flex: 1; gap: 2px; }
.goal-copy strong, .habit-row strong, .book-info strong { font-size: 10px; font-weight: 600; }
.goal-copy small, .habit-row small, .book-info small { color: #999a90; font-size: 9px; }
.goal-copy b { color: var(--olive-dark); font-family: Georgia, serif; font-size: 12px; font-weight: 500; }
.progress-track { height: 4px; margin: 9px 0 0 0; overflow: hidden; border-radius: 5px; background: #eeeee7; }
.progress-track span { display: block; height: 100%; border-radius: inherit; background: #86906a; }
.progress-track span.sand-progress { background: #c3aa7a; }
.add-goal { display: inline-block; margin-top: 19px; color: var(--olive); font-size: 10px; text-decoration: none; }
.habit-row { display: flex; align-items: center; gap: 10px; min-height: 54px; border-top: 1px solid #f0eee8; }
.habit-symbol { display: grid; width: 30px; height: 30px; flex: 0 0 30px; place-items: center; border-radius: 8px; font-size: 16px; }
.habit-symbol.water { background: #edf1eb; color: #829379; }
.habit-symbol.move { background: #f2eee3; color: #ac9560; }
.habit-row > div:nth-child(2) { display: grid; flex: 1; gap: 3px; }
.water-dots { display: flex; gap: 3px; }
.water-dots i { width: 5px; height: 13px; border-radius: 4px; background: #e8e9e1; }
.water-dots i.filled { background: #97a589; }
.mini-ring { display: grid; width: 33px; height: 33px; place-items: center; border: 3px solid #e9e7dc; border-top-color: #b6a16f; border-radius: 50%; color: #858273; font-size: 7px; }
.mood-options { display: flex; justify-content: space-between; gap: 7px; }
.mood-options button { display: flex; min-width: 0; flex: 1; flex-direction: column; align-items: center; gap: 5px; padding: 10px 4px; border: 1px solid transparent; border-radius: 8px; background: #f5f4ee; color: #7f8075; cursor: pointer; font: inherit; font-size: 9px; }
.mood-options button span { font-size: 20px; }
.mood-options button.chosen { border-color: #c7cbb7; background: #eff0e9; color: var(--olive-dark); }
.mood-hint { margin: 12px 0 0; color: #a0a196; font-size: 9px; }
.gratitude-list { display: grid; gap: 6px; margin: 12px 0 0; padding: 0; list-style: none; }
.gratitude-list li { padding-inline-start: 11px; border-inline-start: 2px solid #c8c4a7; color: #76786e; font-size: 10px; line-height: 1.8; }
.book-info { display: flex; align-items: center; gap: 13px; }
.book-cover { display: grid; width: 49px; height: 65px; flex: 0 0 49px; place-content: center; border-radius: 2px 5px 5px 2px; background: #e9e6d8; color: #777b64; font-size: 8px; line-height: 1.8; text-align: center; box-shadow: inset -3px 0 #d8d4c3; }
.book-info > div:last-child { display: grid; gap: 6px; }
.book-info a { color: var(--olive); font-size: 9px; text-decoration: none; }
.week-bars { display: flex; height: 78px; align-items: flex-end; justify-content: space-around; gap: 10px; padding: 2px 5px 0; border-bottom: 1px solid var(--line); }
.week-column { display: flex; height: 100%; flex: 1; flex-direction: column; align-items: center; justify-content: flex-end; gap: 6px; }
.week-column span { width: min(17px, 65%); min-height: 5px; border-radius: 5px 5px 1px 1px; background: #b9bea3; }
.week-column:nth-child(3n) span { background: #d1c5a5; }
.week-column small { color: #a1a297; font-size: 8px; }
.report-note { margin: 11px 0 0; color: #97988d; font-size: 9px; }
.prototype-note { padding: 19px 3px 5px; color: #a0a197; font-size: 9px; text-align: center; }

@media (max-width: 950px) {
  .sidebar { width: 205px; flex-basis: 205px; }
  .topbar { padding: 0 25px; }
  .content-wrap { width: min(100% - 50px, 780px); }
}

@media (max-width: 700px) {
  .mylife { display: block; }
  .sidebar { position: static; width: auto; height: auto; padding: 15px 18px 10px; border-inline-end: 0; border-bottom: 1px solid var(--line); }
  .brand { font-size: 22px; }
  .sidebar-caption, .sidebar-note, .home-link { display: none; }
  .side-nav { display: flex; gap: 3px; margin-top: 10px; overflow-x: auto; padding-bottom: 3px; }
  .nav-link { flex: 0 0 auto; gap: 5px; padding: 8px; font-size: 10px; }
  .nav-link > span { width: auto; font-size: 13px; }
  .topbar { height: 53px; padding: 0 18px; }
  .content-wrap { width: calc(100% - 32px); padding-top: 24px; }
  .welcome { align-items: flex-start; gap: 10px; }
  .welcome h1 { font-size: 23px; }
  .day-count { max-width: 105px; flex-wrap: wrap; justify-content: flex-end; gap: 3px 7px; line-height: 1.5; text-align: left; }
  .dashboard-grid { grid-template-columns: 1fr; gap: 11px; }
  .panel { padding: 17px; }
}
</style>
