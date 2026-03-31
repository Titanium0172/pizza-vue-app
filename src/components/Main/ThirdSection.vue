<script setup>
import eggbacon from '@/assets/images/eggbacon.png';
import rectangleone from '@/assets/images/rectangleone.jpg';
import rectangletwo from '@/assets/images/rectangletwo.jpg';
import buritto from '@/assets/images/buritto.png';
import rectanglethree from '@/assets/images/rectanglethree.jpg';
import rectanglefour from '@/assets/images/rectanglefour.jpg';
import coffee from '@/assets/images/coffee.png';
import rectanglefife from '@/assets/images/rectanglefife.jpg';
import rectanglesix from '@/assets/images/rectanglesix.jpg';
import rectangleseven from '@/assets/images/rectangleseven.jpg';
</script>

<template>
    <section class="rectangle container">
        <div class="rectangle-top">
            <img :src="eggbacon" alt="png" class="rectangle-top__photo">
            <div class="rectangle-top__first">
                <img :src="rectangleone" alt="jpg" class="rectangle-top__first-photo">
                <h3 class="rectangle-top__first-title">
                    HOW WE COOKING
                </h3>
                <a href="#" class="rectangle-top__first-btn">More</a>
            </div>
            <div class="rectangle-top__second">
                <img :src="rectangletwo" alt="jpg" class="rectangle-top__second-photo">
                <h3 class="rectangle-top__second-title">
                    OUR BLOG
                </h3>
                <a href="#" class="rectangle-top__second-btn">More</a>
            </div>
            <div class="rectangle-top__third">
                <h2 class="rectangle-top__third-title">
                    Events
                </h2>
                <p class="rectangle-top__third-text">
                    There are regular events in our pizzeria that will allow you to eat delicious food for a lower price!
                </p>
            </div>
        </div>
        <div class="rectangle-center">
            <div class="rectangle-center__start">
                <img :src="rectanglethree" alt="jpg" class="rectangle-center__start-photo">
                <h3 class="rectangle-center__start-title">
                    TWO PIZZA FOR 1 PRICE
                </h3>
                <a href="#" class="rectangle-center__start-btn">More</a>
            </div>
            <div class="rectangle-center__end">
                <img :src="rectanglefour" alt="jpg" class="rectangle-center__end-photo">
                <h3 class="rectangle-center__end-title">
                    KITCHEN TOUR
                </h3>
                <a href="#" class="rectangle-center__end-btn">More</a>
            </div>
            <img :src="buritto" alt="png" class="rectangle-center__photo">
        </div>
        <div class="rectangle-bottom">
            <img :src="coffee" alt="png" class="rectangle-bottom__photo">
            <div class="rectangle-bottom__first">
                <img :src="rectanglefife" alt="jpg" class="rectangle-bottom__first-photo">
                <h3 class="rectangle-bottom__first-title">
                    FREE COFFEE FOR 3 PIZZA
                </h3>
                <a href="#" class="rectangle-bottom__first-btn">More</a>
            </div>
            <div class="rectangle-bottom__second">
                <img :src="rectanglesix" alt="jpg" class="rectangle-bottom__second-photo">
                <h3 class="rectangle-bottom__second-title">
                    OUR INSTAGRAM
                </h3>
                <a href="#" class="rectangle-bottom__second-btn">More</a>
            </div>
            <div class="rectangle-bottom__third">
                <img :src="rectangleseven" alt="jpg" class="rectangle-bottom__third-photo">
                <h3 class="rectangle-bottom__third-title">
                    WHERE ARE YOU CHOOSE US?
                </h3>
                <a href="#" class="rectangle-bottom__third-btn">More</a>
            </div>
        </div>
    </section>
</template>

<style scoped lang="scss">
.rectangle {
    position: relative;
    padding: 80px 0;

    // ================= TOP =================
    &-top {
        display: grid;
        grid-template-columns: 1fr 1fr 1fr;
        gap: 24px;
        position: relative;

        &__photo {
            position: absolute;
            left: -110px;
            top: 150px;
            width: 220px;
            z-index: 3;
        }

        &__first,
        &__second {
            position: relative;
            height: 260px;
            border-radius: 24px;
            overflow: hidden;

            &::after {
                content: '';
                position: absolute;
                inset: 0;
                //background: rgba(0, 0, 0, 0.45);
            }

            &-photo {
                width: 100%;
                height: 100%;
                object-fit: cover;
            }

            &-title {
                max-width: 170px;
                width: 100%;
                position: absolute;
                top: 80px;
                left: 26px;
                z-index: 2;
                font-family: var(--font-main), sans-serif;
                font-weight: 500;
                font-size: 25px;
                line-height: 109%;
                color: #fff;
            }

            &-btn {
                position: absolute;
                bottom: 40px;
                left: 26px;
                z-index: 2;
                background: linear-gradient(215deg, #ff5d29 0%, #fe9c1c 100%);
                color: #fff;
                padding: 10px 84px;
                border-radius: 30px;
                font-family: var(--font-main), sans-serif;
                font-weight: 500;
                font-size: 15px;
                line-height: 109%;
            }
        }

        &__third {
            padding-top: 85px;
            color: #fff;

            &-title {
                margin-bottom: 20px;
                font-family: var(--font-main), sans-serif;
                font-weight: 800;
                font-size: 69px;
                line-height: 110%;
                color: #fff;
                text-align: right;
            }

            &-text {
                max-width: 427px;
                width: 100%;
                font-family: var(--font-main), sans-serif;
                font-weight: 400;
                font-size: 19px;
                line-height: 136%;
                text-align: right;
                color: #a3a3a3;
            }
        }
    }

    // ================= CENTER =================
    &-center {
        padding-top: 24px;
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 30px;
        position: relative;

        &__photo {
            position: absolute;
            right: -120px;
            top: -20px;
            width: 257px;
            z-index: 3;
        }

        &__start,
        &__end {
            position: relative;
            height: 260px;
            border-radius: 30px;
            overflow: hidden;

            &::after {
                content: '';
                position: absolute;
                inset: 0;
                //background: rgba(0, 0, 0, 0.45);
            }

            &-photo {
                width: 100%;
                height: 100%;
                object-fit: cover;
            }

            &-title {
                max-width: 172px;
                width: 100%;
                position: absolute;
                top: 86px;
                left: 28px;
                z-index: 2;
                font-family: var(--font-main), sans-serif;
                font-weight: 500;
                font-size: 25px;
                line-height: 109%;
                color: #fff;
            }

            &-btn {
                position: absolute;
                bottom: 40px;
                left: 28px;
                z-index: 2;
                background: linear-gradient(215deg, #ff5d29 0%, #fe9c1c 100%);
                color: #fff;
                padding: 10px 84px;
                border-radius: 30px;
                font-family: var(--font-main), sans-serif;
                font-weight: 500;
                font-size: 15px;
                line-height: 109%;
            }
        }
    }

    // ================= BOTTOM =================
    &-bottom {
        padding-top: 24px;
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 30px;
        position: relative;

        &__photo {
            position: absolute;
            left: -80px;
            bottom: -60px;
            width: 200px;
            z-index: 3;
        }

        &__first,
        &__second,
        &__third {
            position: relative;
            height: 260px;
            border-radius: 30px;
            overflow: hidden;

            &::after {
                content: '';
                position: absolute;
                inset: 0;
                //background: rgba(0, 0, 0, 0.45);
            }

            &-photo {
                width: 100%;
                height: 100%;
                object-fit: cover;
            }

            &-title {
                max-width: 181px;
                width: 100%;
                position: absolute;
                top: 87px;
                left: 27px;
                z-index: 2;
                font-family: var(--font-main), sans-serif;
                font-weight: 500;
                font-size: 25px;
                line-height: 109%;
                color: #fff;
            }

            &-btn {
                position: absolute;
                bottom: 33px;
                left: 27px;
                z-index: 2;
                background: linear-gradient(215deg, #ff5d29 0%, #fe9c1c 100%);
                color: #fff;
                padding: 10px 84px;
                border-radius: 30px;
                font-family: var(--font-main), sans-serif;
                font-weight: 500;
                font-size: 15px;
                line-height: 109%;
            }
        }
    }
}

</style>
