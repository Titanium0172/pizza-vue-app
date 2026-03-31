<script setup>
import shop from '@/assets/images/shop.svg';
</script>

<template>
    <div class="navbar">
        <div class="navbar-case container">
            <h2 class="navbar-case__title">
                pizzashop
            </h2>
            <ul class="navbar-case__list">
                <li>
                    <router-link to="/" class="navbar-case__list-link" active-class="active">Home</router-link>
                </li>
                <li>
                    <router-link to="/menu" class="navbar-case__list-link" active-class="active">Menu</router-link>
                </li>
                <li>
                    <router-link to="/events" class="navbar-case__list-link" active-class="active">Events</router-link>
                </li>
                <li>
                    <router-link to="/aboutus" class="navbar-case__list-link" active-class="active">About us</router-link>
                </li>
            </ul>
            <div class="navbar-case__duo">
                <a href="#" class="navbar-case__duo-btn">Log in</a>
                <img :src="shop" alt="svg" class="navbar-case__duo-photo">
            </div>
        </div>
    </div>
</template>

<style scoped lang="scss">
.navbar {

    &-case {
        display: flex;
        align-items: center;    /* центр по горизонтали */
        justify-content: space-between; /* верх-низ распределение */
        height: 80px;           /* чтобы space-between работал */

        &__title {
            font-family: var(--font-main), sans-serif;
            font-weight: 800;
            font-size: 34px;
            line-height: 110%;

            /* Градиентный текст */
            background: linear-gradient(215deg, #ff6432 0%, #ffa228 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;

            cursor: default;
        }

        &__list {
            display: flex;
            gap: 80px;

            &-link {
                font-family: var(--font-alt), sans-serif;
                font-weight: 500;
                font-size: 18px;
                color: #999; /* базовый цвет */
                transition: color 0.3s;
                position: relative;


                &:hover {
                    color: #ff9432;
                }

                &:hover::after {
                    content: '';
                    position: absolute;
                    left: 50%;
                    bottom: -17px; /* змінили на 7px від тексту */
                    transform: translateX(-50%);
                    width: 6px;
                    height: 6px;
                    background-color: #ff9432;
                    border-radius: 50%;
                }
            }
        }

        &__duo {
            display: flex;
            align-items: center;
            gap: 15px;

            &-btn {
                font-family: var(--font-alt), sans-serif;
                font-weight: 600;
                font-size: 16px;
                color: #fff;
                padding: 11px 56px 10px 56px;
                background: linear-gradient(215deg, #ff5d29 0%, #fe9c1c 100%);
                border-radius: 700px 675px 700px 700px;
                transition: all 0.3s;
            }

            &-photo {
                width: 40px;
                height: 40px;
                background: linear-gradient(215deg, #ff6432 0%, #ffa228 100%);
                border-radius: 525px;
                padding: 6px 6px 7.3px 6px;
            }
        }
    }
}

</style>
