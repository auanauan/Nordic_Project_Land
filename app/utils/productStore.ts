import { defineStore } from "pinia";
import axios from "axios";

// กำหนด type ของ Category
interface Category {
  id: number;
  name: string;
}

// กำหนด type ของ Product
interface Product {
  id: number;
  title: string;
  description?: string;
  price: number;
  category?: Category;
  images: string[];
}

interface ProductState {
  products: Product[];
  loading: boolean;
  error: string | null;
  searchKeyword: string;
  category: string;
  categories: string[];
}

export const useProductStore = defineStore("product", {
  state: (): ProductState => ({
    products: [],
    loading: false,
    error: null,
    searchKeyword: "",
    category: "All",
    categories: [],
  }),

  actions: {
    async loadProducts() {
      this.loading = true;
      this.error = null;
      try {
        const response = await axios.get<Product[]>(
          "https://api.escuelajs.co/api/v1/products"
        );
        this.products = response.data;
        // แยกหมวดหมู่ไม่ซ้ำ
        this.categories = Array.from(
          new Set(
            response.data
              .map((p) => p.category?.name)
              .filter((name): name is string => !!name)
          )
        );
      } catch (err: unknown) {
        if (err instanceof Error) {
          this.error = err.message;
        } else {
          this.error = "Error loading products";
        }
      } finally {
        this.loading = false;
      }
    },
    setSearchKeyword(keyword: string) {
      this.searchKeyword = keyword.toLowerCase();
    },
    setCategory(category: string) {
      this.category = category;
    },
  },

  getters: {
    filteredProducts(state): Product[] {
      const selectedCat = state.category.toLowerCase();
      return state.products.filter((product) => {
        const productCat = product.category?.name.toLowerCase() || "";
        const matchCategory =
          selectedCat === "all" || productCat === selectedCat;
        const matchSearch =
          product.title.toLowerCase().includes(state.searchKeyword) ||
          product.description?.toLowerCase().includes(state.searchKeyword);
        return matchCategory && matchSearch;
      });
    },
  },
});
