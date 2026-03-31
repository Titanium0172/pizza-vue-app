<script setup>
import allpizza from '@/assets/images/allpizza.png';
import vectorsmall from '@/assets/images/vectorsmall.svg';
import aboutright from '@/assets/images/aboutright.jpg';
import pizza from "@/assets/images/pizza.png";
import fries from "@/assets/images/fries.png";
</script>

<template>
    <section class="about container">
        <div class="about-left">
            <h2 class="about-left__title">
                About us
            </h2>
            <p class="about-left__text">
                In just a couple of years, we have opened 6 outlets in different cities: Kazan, Chelyabinsk, Ufa,
                Samara, Izhevsk, and in the future we plan to develop the network in other major cities of Russia.
            </p>
            <img :src="allpizza" alt="png" class="about-left__photo">
            <p class="about-left__wtext">
                The kitchen of each point is at least: 400-500 sq. m. meters, hundreds of employees, smoothly performing
                work in order to receive / prepare / form / deliver customer orders on time.
            </p>
        </div>
        <img :src="vectorsmall" alt="svg" class="about-photo">
        <div class="about-right">
            <img :src="pizza" alt="png" class="about-right__phototop">
            <img :src="aboutright" alt="jpg" class="about-right__photo">
            <img :src="fries" alt="png" class="about-right__photobottom">
        </div>
    </section>
</template>

<style scoped lang="scss">
.about {
    position: relative;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 30px 0 50px 0;

    &-left {
        //max-width: 520px;
        //width: 100%;
        z-index: 2;

        &__title {
            font-family: var(--font-main), sans-serif;
            font-weight: 800;
            font-size: 69px;
            line-height: 110%;
            color: #fff;
            padding-bottom: 14px;
        }

        &__text {
            max-width: 459px;
            width: 100%;
            font-family: var(--font-main), sans-serif;
            font-weight: 400;
            font-size: 19px;
            line-height: 136%;
            color: #a3a3a3;
        }

        &__photo {
            width: 400px;
            padding: 22px 0 23px 0;
        }

        &__wtext {
            max-width: 423px;
            width: 100%;
            font-family: var(--font-main), sans-serif;
            font-weight: 400;
            font-size: 19px;
            line-height: 136%;
            color: #a3a3a3;
        }
    }

    &-photo {
        position: absolute;
        left: 45%;
        top: 50%;
        transform: translate(-50%, -50%);
        opacity: 0.4;
    }

    &-right {
        position: relative;
        z-index: 1;

        &__photo {
            width: 520px;
            border-radius: 34px;
            box-shadow: 0 30px 60px rgba(0, 0, 0, 0.6);
        }

        &__phototop {
            position: absolute;
            top: -40px;
            right: -90px;
            //width: 120px;
        }

        &__photobottom {
            position: absolute;
            bottom: -30px;
            left: -90px;
            //width: 140px;
        }
    }
}

</style>
