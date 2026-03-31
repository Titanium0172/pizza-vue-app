<script setup>
import piperony from '@/assets/images/piperony.jpg';
import fifespizza from '@/assets/images/fifespizza.png';
import sixspizza from '@/assets/images/sixspizza.png';
import sevenspizza from '@/assets/images/sevenspizza.png';
import eightspizza from '@/assets/images/eightspizza.png';

import {ref} from 'vue';

const sizes = [
    {label: '22', multiplier: 1},
    {label: '28', multiplier: 1.2},
    {label: '33', multiplier: 1.4},
];

const pizzas = ref([
    {
        title: 'Argentina',
        image: fifespizza,
        description: 'Filling: onion, potato, tomato, mushrooms, cheese, olives, meat...',
        basePrice: 7.35,
        selectedSize: sizes[1],
        count: 1,
    },
    {
        title: 'Gribnaya',
        image: sixspizza,
        description: 'Filling: onion, potato, tomato, mushrooms, cheese, olives, meat...',
        basePrice: 6.35,
        selectedSize: sizes[1],
        count: 1,
    },
    {
        title: 'Tomato',
        image: sevenspizza,
        description: 'Filling: onion, potato, tomato, mushrooms, cheese, olives, meat...',
        basePrice: 7.35,
        selectedSize: sizes[1],
        count: 1,
    },
    {
        title: 'Italian x2',
        image: eightspizza,
        description: 'Filling: onion, potato, tomato, mushrooms, cheese, olives, meat...',
        basePrice: 8.35,
        selectedSize: sizes[1],
        count: 1,
    },
]);

function getPrice(pizza) {
    return (pizza.basePrice * pizza.selectedSize.multiplier * pizza.count).toFixed(2);
}

function orderNow(pizza) {
    const message = `
🍕 Order details:
Pizza: ${pizza.title}
Size: ${pizza.selectedSize.label} cm
Quantity: ${pizza.count}
Price: ${getPrice(pizza)} $
    `.trim();

    alert(message);
    // console.log(message); // если нужно в консоль
}
</script>

<template>
<section class="center container">
    <div class="center-top">
        <img :src="piperony" alt="jpg" class="center-top__photo">
        <h2 class="center-top__title">
            MOST POPULAR PIZZA
        </h2>
    </div>
    <div class="center-bottom">
        <div
            class="center-bottom__item"
            v-for="(pizza, index) in pizzas"
            :key="index"
        >
            <img :src="pizza.image" alt="png" class="center-bottom__item-photo"/>

            <h3 class="center-bottom__item-title">{{ pizza.title }}</h3>

            <p class="center-bottom__item-text">
                {{ pizza.description }}
            </p>

            <!-- SIZE -->
            <div class="center-bottom__item-sizes">
                <button
                    class="center-bottom__item-sizes-btn"
                    v-for="size in sizes"
                    :key="size.label"
                    :class="{ active: size.label === pizza.selectedSize.label }"
                    @click="pizza.selectedSize = size"
                >
                    {{ size.label }}
                </button>
            </div>

            <!-- INGREDIENTS -->
            <button class="center-bottom__item-ingredients">+ Ingredients</button>

            <!-- PRICE + COUNTER -->
            <div class="center-bottom__item-duo">
      <span class="center-bottom__item-duo-price">
        {{ getPrice(pizza) }} $
      </span>

                <div class="center-bottom__item-duo-counter">
                    <button @click="pizza.count--" :disabled="pizza.count === 1">−</button>
                    <span>{{ pizza.count }}</span>
                    <button @click="pizza.count++">+</button>
                </div>
            </div>

            <button
                class="center-bottom__item-order"
                @click="orderNow(pizza)"
            >
                Order Now
            </button>
        </div>
    </div>
</section>
</template>

<style scoped lang="scss">
.center {
    margin-top: 54px;

    &-top {
        margin-bottom: 54px;
        position: relative;
        display: flex;
        justify-content: center;
        &__photo {
            border-radius: 38px;
        }
        &__title {
            position: absolute;
            top: 143px;
            left: 324px;
            font-family: var(--font-main), sans-serif;
            font-weight: 500;
            font-size: 43px;
            line-height: 109%;
            color: #fff;
        }
    }

    &-bottom {
        display: flex;

        &__item {
            max-width: 297px;
            width: 100%;
            display: flex;
            flex-direction: column;
            align-items: center;
            padding: 20px;

            &-title {
                font-family: var(--font-decor), sans-serif;
                font-weight: 500;
                font-size: 25px;
                line-height: 110%;
                color: #fff;
            }

            &-text {
                max-width: 290px;
                width: 100%;
                font-family: var(--font-alt), sans-serif;
                font-weight: 400;
                font-size: 14px;
                line-height: 110%;
                color: #a3a3a3;
                padding: 20px 0 20px 0;
            }

            &-sizes {
                display: flex;
                justify-content: center;
                gap: 10px;

                &-btn {
                    width: 36px;
                    height: 36px;
                    border-radius: 50%;
                    border: 1px solid #a3a3a3;
                    background: transparent;
                    color: #a3a3a3; // 👈 СЕРЫЙ по умолчанию
                    cursor: pointer;
                    transition: all 300ms ease;

                    &.active {
                        background: #ff8a00;
                        color: #fff; // 👈 белый на оранжевом
                    }
                }
            }

            &-ingredients {
                margin: 20px 0;
                padding: 10px 24px;
                border-radius: 50px;
                border: 1px solid #ff8a00;
                background: transparent;
                color: #ff8a00;
                cursor: pointer;
            }

            &-duo {
                width: 100%;
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 20px;

                &-price {
                    font-family: var(--font-main), sans-serif;
                    font-weight: 500;
                    font-size: 25px;
                    line-height: 110%;
                    color: #fff;
                }

                &-counter {
                    display: flex;
                    align-items: center;
                    gap: 10px;

                    span {
                        min-width: 20px;
                        text-align: center;
                        font-family: var(--font-main), sans-serif;
                        font-weight: 500;
                        font-size: 16px;
                        color: #a3a3a3; // 🔥 СЕРЫЙ как описание
                    }

                    button {
                        width: 28px;
                        height: 28px;
                        border-radius: 50%;
                        background: transparent;
                        border: 1px solid #ff8a00;
                        color: white;
                        cursor: pointer;
                    }

                    button:disabled {
                        opacity: 0.4;
                        cursor: not-allowed;
                    }
                }
            }

            &-order {
                width: 100%;
                padding: 14px;
                border-radius: 50px;
                border: none;
                background: linear-gradient(215deg, #ff5924, #ffa229);
                color: #fff;
                font-size: 16px;
                cursor: pointer;
            }
        }
    }
}
</style>
