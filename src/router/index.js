import { createRouter, createWebHistory } from 'vue-router'
import HeaderPage from '../views/HeaderPage.vue'
import FooterPage from '../views/FooterPage.vue'
import LoginPage from '../views/LoginPage.vue'
import SignUpPage from '../views/SignUpPage.vue'
import ProductPage from '../views/ProductPage.vue'
import CartPage from '../views/CartPage.vue'
import SliderCouponPage from '../views/SliderCouponPage.vue'
import SliderRecommendationsPage from '../views/SliderRecommendationsPage.vue'
import FavoritesPage from '../views/FavoritesPage.vue'
import CampaignsPage from '../views/CampaignsPage.vue'


const routes = [
{ path: '/', redirect: '/product' },
{ path: '/header', component: HeaderPage },
{ path: '/footer', component: FooterPage },
{ path: '/login', component: LoginPage },
{ path: '/signup', component: SignUpPage },
{ path: '/product', component: ProductPage },
{ path: '/cart', component: CartPage },
{ path: '/slider-coupon', component: SliderCouponPage },
{ path: '/slider-recommend', component: SliderRecommendationsPage },
{ path: '/favorites', component: FavoritesPage },
{ path: '/campaigns', component: CampaignsPage },
]


const router = createRouter({
history: createWebHistory(),
routes,
})


export default router