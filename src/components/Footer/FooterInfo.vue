<script setup>
import allicon from '@/assets/images/allicon.svg';
</script>

<template>
    <footer class="footer-info">
        <div class="footer-info__top container">
            <!-- LOGO -->
            <h2 class="footer-info__top-title">
                pizzashop
            </h2>

            <!-- NAV -->
            <ul class="footer-info__top-list">
                <li><router-link to="/" class="footer-info__top-list-link" active-class="active">Home</router-link></li>
                <li><a href="#" class="footer-info__top-list-link">To Order</a></li>
                <li><router-link to="/aboutus" class="footer-info__top-list-link" active-class="active">About us</router-link></li>
                <li><router-link to="/events" class="footer-info__top-list-link" active-class="active">Events</router-link></li>
                <li><a href="#" class="footer-info__top-list-link">Menu</a></li>
            </ul>
            <ul class="footer-info__top-list">
                <li><router-link to="/events" class="footer-info__top-list-link" active-class="active">Events</router-link></li>
                <li><a href="#" class="footer-info__top-list-link">3 Pizza 1 Free Coffee</a></li>
                <li><a href="#" class="footer-info__top-list-link">2 Pizza for 1 Price</a></li>
                <li><a href="#" class="footer-info__top-list-link">Kitchen Tour</a></li>
            </ul>
            <ul class="footer-info__top-list">
                <li><router-link to="/menu" class="footer-info__top-list-link" active-class="active">Menu</router-link></li>
                <li><a href="#" class="footer-info__top-list-link">Show All</a></li>
                <li><a href="#" class="footer-info__top-list-link">Seaproducts</a></li>
                <li><a href="#" class="footer-info__top-list-link">Vegan</a></li>
                <li><a href="#" class="footer-info__top-list-link">Meat</a></li>
            </ul>
            <ul class="footer-info__top-list">
                <router-link to="/aboutus" class="footer-info__top-list-link" active-class="active">About us</router-link>
                <li><a href="#" class="footer-info__top-list-link">Our History</a></li>
                <li><a href="#" class="footer-info__top-list-link">Why We?</a></li>
            </ul>
        </div>

        <!-- BOTTOM -->
        <div class="footer-info__bottom container">
            <a href="tel:+79373335533" class="footer-info__bottom-phone">
                +7 (937) 333-55-33
            </a>
            <img :src="allicon" alt="footer-info__bottom-photo">
        </div>
    </footer>
</template>

<style scoped lang="scss">
.footer-info {
    background: radial-gradient(80% 80% at 0% 0%, #2a1408 0%, #0b0502 100%);
    padding: 80px 0 40px;
    color: #bfbfbf;

    &__top {
        display: flex;
        justify-content: space-between;
        margin-bottom: 60px;

        &-title {
            font-family: var(--font-main), sans-serif;
            font-weight: 800;
            font-size: 29px;
            line-height: 110%;
            background: linear-gradient(215deg, #ff6432 0%, #ffa228 100%);
            background-clip: text;
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
        }

        &-list {
            display: flex;
            flex-direction: column;
            gap: 19px;

            &-link {
                font-family: var(--font-decor), sans-serif;
                font-weight: 400;
                font-size: 17px;
                line-height: 126%;
                letter-spacing: -0.02em;
                color: #515151;
                transition: all 500ms;
            }
            .active {
                font-family: var(--font-main), sans-serif;
                font-weight: 400;
                font-size: 19px;
                line-height: 126%;
                letter-spacing: -0.02em;
                color: #a3a3a3;
            }

            &-link:hover {
                color: #ff9f1c;
            }
        }
    }
    &__bottom {
        display: flex;
        justify-content: space-between;
        align-items: center;
        border-top: 1px solid rgba(255, 255, 255, 0.05);
        padding-top: 30px;

        &-phone {
            font-family: var(--font-alt), sans-serif;
            font-weight: 400;
            font-size: 20px;
            line-height: 126%;
            letter-spacing: -0.02em;
            background: linear-gradient(215deg, #ff612e 0%, #ffa32b 100%);
            background-clip: text;
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
        }
    }
}

</style>
