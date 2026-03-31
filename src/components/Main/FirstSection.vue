<script setup>
import { ref, computed } from 'vue';

import firstpizza from '@/assets/images/firstpizza.png';
import secondpizza from '@/assets/images/secondpizza.png';
import thirdpizza from '@/assets/images/thirdpizza.png';
import fourspizza from '@/assets/images/fourspizza.png';

const sizes = [
    { label: '22', multiplier: 1 },
    { label: '28', multiplier: 1.2 },
    { label: '33', multiplier: 1.4 },
];

const pizzas = ref([
    {
        title: 'Italian',
        image: firstpizza,
        description: 'Filling: onion, potato, tomato, mushrooms, cheese, olives, meat...',
        basePrice: 8.35,
        selectedSize: sizes[1],
        count: 1,
        category: 'meat',
    },
    {
        title: 'Venecia',
        image: secondpizza,
        description: 'Filling: onion, potato, tomato, mushrooms, cheese, olives, meat...',
        basePrice: 7.35,
        selectedSize: sizes[1],
        count: 1,
        category: 'vegetarian',
    },
    {
        title: 'Sea',
        image: thirdpizza,
        description: 'Filling: onion, potato, tomato, mushrooms, cheese, olives, meat...',
        basePrice: 9.35,
        selectedSize: sizes[1],
        count: 1,
        category: 'sea',
    },
    {
        title: 'Mushroom',
        image: fourspizza,
        description: 'Filling: onion, potato, tomato, mushrooms, cheese, olives, meat...',
        basePrice: 8.35,
        selectedSize: sizes[1],
        count: 1,
        category: 'mushroom',
    },
]);

const activeCategory = ref('all');

const filteredPizzas = computed(() => {
    if (activeCategory.value === 'all') {
        return pizzas.value;
    }
    return pizzas.value.filter(
        pizza => pizza.category === activeCategory.value
    );
});

function getPrice(pizza) {
    return (pizza.basePrice * pizza.selectedSize.multiplier * pizza.count).toFixed(2);
}

function orderNow(pizza) {
    alert(`
🍕 Order details:
Pizza: ${pizza.title}
Size: ${pizza.selectedSize.label} cm
Quantity: ${pizza.count}
Price: ${getPrice(pizza)} $
    `.trim());
}
</script>


<template>
    <section class="menu container">
        <div class="menu-top">
            <h2 class="menu-top__title">
                Menu
            </h2>
            <ul class="menu-top__list">
                <li><a @click="activeCategory = 'all'" class="menu-top__list-link">Show All</a></li>
                <li><a @click="activeCategory = 'meat'" class="menu-top__list-link">Meat</a></li>
                <li><a @click="activeCategory = 'vegetarian'" class="menu-top__list-link">Vegetarian</a></li>
                <li><a @click="activeCategory = 'sea'" class="menu-top__list-link">Sea products</a></li>
                <li><a @click="activeCategory = 'mushroom'" class="menu-top__list-link">Mushroom</a></li>
            </ul>
        </div>
        <div class="menu-bottom">
            <div
                class="menu-bottom__item"
                v-for="(pizza, index) in filteredPizzas"
                :key="index"
            >
                <img :src="pizza.image" class="menu-bottom__item-photo"/>

                <h3 class="menu-bottom__item-title">{{ pizza.title }}</h3>

                <p class="menu-bottom__item-text">
                    {{ pizza.description }}
                </p>

                <!-- SIZE -->
                <div class="menu-bottom__item-sizes">
                    <button
                        class="menu-bottom__item-sizes-btn"
                        v-for="size in sizes"
                        :key="size.label"
                        :class="{ active: size.label === pizza.selectedSize.label }"
                        @click="pizza.selectedSize = size"
                    >
                        {{ size.label }}
                    </button>
                </div>

                <!-- INGREDIENTS -->
                <button class="menu-bottom__item-ingredients">+ Ingredients</button>

                <!-- PRICE + COUNTER -->
                <div class="menu-bottom__item-duo">
      <span class="menu-bottom__item-duo-price">
        {{ getPrice(pizza) }} $
      </span>

                    <div class="menu-bottom__item-duo-counter">
                        <button @click="pizza.count--" :disabled="pizza.count === 1">−</button>
                        <span>{{ pizza.count }}</span>
                        <button @click="pizza.count++">+</button>
                    </div>
                </div>

                <button
                    class="menu-bottom__item-order"
                    @click="orderNow(pizza)"
                >
                    Order Now
                </button>
            </div>
        </div>
    </section>
</template>

<style scoped lang="scss">
.menu {
    &-top {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 49px;

        &__title {
            font-family: var(--font-main), sans-serif;
            font-weight: 800;
            font-size: 69px;
            line-height: 110%;
            color: #fff;
        }

        &__list {
            display: flex;

            &-link {
                font-family: var(--font-alt), sans-serif;
                font-weight: 500;
                font-size: 20px;
                line-height: 110%;
                color: #fff;
                padding: 20px 59px;
                border-radius: 100px;
                background: linear-gradient(215deg, #ff5924 0%, #ffa229 100%);
                background-size: 0% 100%;
                background-repeat: no-repeat;
                transition:
                    background-size 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55),
                    transform 0.3s ease,
                    box-shadow 0.3s ease;
            }
            &-link:hover {
                background-size: 100% 100%;
                transform: translateY(-5px) scale(1.05);
                box-shadow: 0 12px 40px rgba(255, 107, 0, 0.15);
            }
        }
    }

    &-bottom {
        display: flex;
        gap: 20px;

        justify-content: center;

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
