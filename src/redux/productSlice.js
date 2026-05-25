import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  products: [
    {
      id: 1,
      name: "Football",
      price: 500,
      image:
        "https://images.unsplash.com/photo-1517466787929-bc90951d0974",
    },

    {
      id: 2,
      name: "Cricket Bat",
      price: 1200,
      image:
        "https://images.unsplash.com/photo-1593766827228-8737b4534aa6",
    },

    {
      id: 3,
      name: "Sports Shoes",
      price: 2500,
      image:
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
    },

    {
      id: 4,
      name: "Basketball",
      price: 900,
      image:
        "https://images.unsplash.com/photo-1546519638-68e109498ffc",
    },

    {
      id: 5,
      name: "Sports T-Shirt",
      price: 700,
      image:
        "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab",
    },

    {
      id: 6,
      name: "Tennis Racket",
      price: 1800,
      image:
        "https://images.unsplash.com/photo-1622279457486-62dcc4a431d6",
    },

    {
      id: 7,
      name: "Gym Gloves",
      price: 450,
      image:
        "https://images.unsplash.com/photo-1517836357463-d25dfeac3438",
    },

    {
      id: 9,
      name: "Volleyball",
      price: 550,
      image:
        "https://images.unsplash.com/photo-1612872087720-bb876e2e67d1",
    },

    {
      id: 10,
      name: "Sports Jacket",
      price: 2200,
      image:
        "https://images.unsplash.com/photo-1523398002811-999ca8dec234",
    },
  ],
};

const productSlice = createSlice({
  name: "products",
  initialState,
  reducers: {},
});

export default productSlice.reducer;