<script setup>
import vectorsmall from "@/assets/images/vectorsmall.svg";
import shouravleft from "@/assets/images/shouravleft.png";
import vectorbig from "@/assets/images/vectorbig.svg";
import pizza from "@/assets/images/pizza.png";
import shouravright from "@/assets/images/shouravright.png";
import fries from "@/assets/images/fries.png";
</script>

<template>
    <div class="header-content container">
        <div class="header-content__left">
            <h1 class="header-content__left-title">
                The Fastest <img :src="vectorsmall" alt="svg" class="header-content__left-photo"> <br/>
                Pizza <span>⚡</span> Delivery
            </h1>

            <p class="header-content__left-text">
                We will deliver juicy pizza for your family in 30 minutes,
                if the courier is late – <span>pizza is free</span>!
            </p>

            <p class="header-content__left-process">Cooking process:</p>

            <div class="header-content__left-video">
                <img :src="shouravleft" alt="png">
                <span class="header-content__left-video-span">▶</span>
            </div>

            <div class="header-content__left-buttons">
                <button class="header-content__left-buttons-primary">To order</button>
                <button class="header-content__left-buttons-secondary">Pizza-Menu</button>
            </div>
            <img :src="vectorbig" alt="svg" class="header-content__left-image">
        </div>
        <div class="header-content__right">
            <img :src="pizza" alt="png" class="header-content__right-phototop">
            <img :src="shouravright" alt="png" class="header-content__right-photobig">
            <img :src="fries" alt="png" class="header-content__right-photobottom">
        </div>
    </div>
</template>

<style scoped lang="scss">
.header-content {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 80px 0;
    gap: 60px;

    &__left {

        &-title {
            font-family: var(--font-main), sans-serif;
            font-weight: 800;
            font-size: 69px;
            line-height: 110%;
            color: #fff;
        }

        &-text {
            max-width: 411px;
            width: 100%;
            font-family: var(--font-main), sans-serif;
            font-weight: 400;
            font-size: 19px;
            line-height: 151%;
            color: #a3a3a3;
            padding: 12.3px 0 23px 0;

            span {
                color: #fff;
            }
        }

        &-process {
            font-family: var(--font-main), sans-serif;
            font-weight: 400;
            font-size: 19px;
            line-height: 136%;
            color: #a3a3a3;
        }

        &-video {
            top: 0;
            right: 24px;
            width: 272px;
            height: 193px;
            border-radius: 20px;
            position: relative;
            overflow: hidden;
            cursor: pointer;

            img {
                width: 100%;
                height: 100%;
                object-fit: cover;
            }

            &-span {
                position: absolute;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                width: 81px;
                height: 81px;
                padding: 30px 28px 32px 34px;
                border-radius: 50%;
                background: #111;
                border: 2px solid #ff8a00;
                color: #ff8a00;
                font-size: 33px;
                display: flex;
                align-items: center;
                justify-content: center;
            }
        }

        &-buttons {
            position: relative;
            margin-top: 28px;
            width: 360px;
            height: 64px;
            border-radius: 999px;
            border: 1px solid #ff8a00;
            overflow: hidden;
            display: flex;

            /* 🔥 ползунок */
            &::before {
                content: "";
                position: absolute;
                top: 0;
                left: 0;
                width: 50%;
                height: 100%;
                border-radius: 999px;
                background: linear-gradient(135deg, #ff7a00, #ffb347);
                transition: transform 0.35s ease;
                z-index: 1;
            }

            &-primary,
            &-secondary {
                flex: 1;
                background: transparent;
                border: none;
                font-weight: 600;
                font-size: 18px;
                cursor: pointer;
                z-index: 2;
                position: relative;
            }

            &-primary {
                color: white;
            }

            &-secondary {
                color: #ff8a00;
            }

            /* 👉 hover на вторую кнопку */
            &:has(.header-content__left-buttons-secondary:hover)::before {
                transform: translateX(100%);
            }

            /* 👉 hover на первую */
            &:has(.header-content__left-buttons-primary:hover)::before {
                transform: translateX(0);
            }
        }

        &-image {
            position: absolute;
            bottom: -220px;
            left: 600px;
        }

    }

    &__right {
        position: relative;
        /* 🍕 ПИЦЦА — главная */
        &-phototop {
            position: absolute;
            right: -90px;
            top: 10px;
            transform: translateY(-50%);
        }
        /* 🍟 КАРТОШКА — снизу */
        &-photobottom {
            position: absolute;
            bottom: -50px;
            left: -110px;

        }

    }
}

</style>
