<template>
  <section class="product-list">
    <div class="products-grid">
      <div
        v-for="product in productStore.filteredProducts"
        :key="product.id"
        class="container"
        :style="{ backgroundImage: `url(${product.images[0]})` }"
      >
        <div class="overlay">
          <div class="items" />
          <div class="items head">
            <p>{{ product.title }}</p>
            <hr >
          </div>
          <div class="items price">
            <p class="old">
              {{
                product.price.toLocaleString("en-US", {
                  style: "currency",
                  currency: "THB",
                })
              }}
            </p>
            <p class="new">
              {{
                (product.price * 0.5).toLocaleString("en-US", {
                  style: "currency",
                  currency: "THB",
                })
              }}
            </p>
          </div>
          <div class="items cart">
            <i class="fa fa-shopping-cart" />
            <span>ADD TO CART</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { onMounted } from "vue";
import { useProductStore } from "../utils/productStore";

const productStore = useProductStore();

onMounted(() => {
  productStore.loadProducts();
});
</script>

<style scoped lang="scss">
$bg: #fef5df;

body {
  background-color: $bg;
}

.product-list {
  padding: 2rem;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
}

.container {
  width: 100%;
  aspect-ratio: 3 / 4;
  background-color: black;
  background-size: cover;
  background-position: center;
  cursor: pointer;
  position: relative;
  margin: auto;
  box-shadow: 0 0 5px #000;
  overflow: hidden;
}

.overlay {
  width: 100%;
  height: 100%;
  display: grid;
  grid-template-rows: 1fr 2fr 2fr 1fr;
  background: rgba(77, 77, 77, 0.9);
  color: $bg;
  opacity: 0;
  transition: all 0.5s;
  font-family: "Playfair Display", serif;
}

.items {
  padding-left: 20px;
  letter-spacing: 3px;
}

.head {
  font-size: 22px;
  line-height: 30px;
  transform: translateY(40px);
  transition: all 0.7s;
  position: relative;

  hr {
    display: block;
    width: 0;
    border: none;
    border-bottom: solid 2px $bg;
    position: absolute;
    bottom: 0;
    left: 20px;
    transition: all 0.5s;
  }
}

.price {
  font-size: 18px;
  line-height: 16px;
  font-weight: bold;
  opacity: 0;
  transform: translateY(40px);
  transition: all 0.7s;

  .old {
    text-decoration: line-through;
    color: lighten(rgb(77, 77, 77), 40%);
  }
}

.cart {
  font-size: 12px;
  opacity: 0;
  letter-spacing: 1px;
  font-family: "Lato", sans-serif;
  transform: translateY(40px);
  transition: all 0.7s;

  i {
    font-size: 16px;
  }

  span {
    margin-left: 10px;
  }
}

.container:hover .overlay {
  opacity: 1;

  .head {
    transform: translateY(0px);
  }

  hr {
    width: 75px;
    transition-delay: 0.4s;
  }

  .price {
    transform: translateY(0px);
    transition-delay: 0.3s;
    opacity: 1;
  }

  .cart {
    transform: translateY(0px);
    transition-delay: 0.6s;
    opacity: 1;
  }
}
</style>
