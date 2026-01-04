import { create } from "zustand";
import axios from "axios";
import toast from "react-hot-toast";

const BASE_URL = import.meta.env.MODE === "development"
  ? "http://localhost:3000"
  : "";

export const useProductStore = create((set, get) => ({
  products: [],
  loading: false,
  error: null,

  currentProduct: null,

  formData: {
    name: "",
    price: "",
    image: "",
  },

  setFormData: (formData) => set({ formData }),
  resetFormData: () => set({
    formData: { name: "", price: "", image: "" }
  }),

  addProduct: async (e) => {
    e.preventDefault();
    set({ loading: true });
    try {
      const { formData } = get();
      await axios.post(`${BASE_URL}/api/products`, formData);
      await get().fetchProducts();
      get().resetFormData();
      toast.success("Product added successfully");

      document.getElementById("add_product_modal").close();
    } catch (err) {
      console.log("Error adding product: ", err);
      toast.error("Something went wrong! Please try again");

      if (err.status === 429) {
        set({
          error: "Rate limit exceeded! Please try after some time",
          products: []
        });
      } else if (err.status === 404) {
        set({
          error: "No products found",
          products: []
        });
      } else {
        set({
          error: "Something went wrong! Please try again",
          products: []
        });
      }
    } finally {
      set({ loading: false });
    }
  },

  fetchProducts: async () => {
    set({ loading: true });
    try {
      const response = await axios.get(`${BASE_URL}/api/products`);
      set({
        products: response.data.data,
        error: null
      });
    } catch (err) {
      if (err.status === 429) {
        set({
          error: "Rate limit exceeded! Please try after some time",
          products: []
        });
      } else if (err.status === 404) {
        set({
          error: "No products found",
          products: []
        });
      } else {
        set({
          error: "Something went wrong! Please try again",
          products: []
        });
      }
    } finally {
      set({ loading: false });
    }
  },

  deleteProduct: async (id) => {
    set({ loading: true });

    try {
      await axios.delete(`${BASE_URL}/api/products/${id}`);
      set(prev => ({
        products: prev.products.filter(product => product.id !== id),
        error: null
      }));
      toast.success("Product deleted successfully");
    } catch (err) {
      console.log("Error in deleting product: ", err);
      toast.error("Something went wrong! Please try again");

      if (err.status === 429) {
        set({ error: "Rate limit exceeded! Please try after some time" });
      } else {
        set({ error: "Something went wrong! Please try again" });
      }
    } finally {
      set({ loading: false });
    }
  },

  fetchProduct: async (id) => {
    set({ loading: true });

    try {
      const response = await axios.get(`${BASE_URL}/api/products/${id}`);
      set({
        currentProduct: response.data.data,
        formData: response.data.data, // Prefilling form with current product
        error: null
      });
    } catch (error) {
      console.log("Error in fetching Product: ", error);
      set({
        error: "Something went wrong! Please try again",
        currentProduct: null
      });
    } finally {
      set({ loading: false });
    }
  },

  updateProduct: async (id) => {
    set({ loading: true });

    try {
      const { formData } = get();
      const response = await axios.put(`${BASE_URL}/api/products/${id}`, formData);
      set({
        currentProduct: response.data.data,
        error: null
      });
      toast.success("Product updated successfully");
    } catch (error) {
      console.log("Error in updating Product: ", error);
      toast.error("Something went wrong! Please try again");
      set({
        error: "Something went wrong! Please try again",
      });
    } finally {
      set({ loading: false });
    }
  }
}));