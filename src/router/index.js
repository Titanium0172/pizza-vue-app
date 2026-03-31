import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '@/views/HomePage.vue'
import MenuPage from '@/views/MenuPage.vue'
import EventsPage from '@/views/EventsPage.vue'
import AboutUsPage from '@/views/AboutUsPage.vue'

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        { path: '/', name: 'home', component: HomePage, meta: { fullScreen: true } },
        { path: '/menu', name: 'menu', component: MenuPage, meta: { fullScreen: true } },
        { path: '/events', name: 'events', component: EventsPage, meta: { fullScreen: true } },
        { path: '/aboutus', name: 'aboutus', component: AboutUsPage, meta: { fullScreen: true } },
    ]
})

export default router
