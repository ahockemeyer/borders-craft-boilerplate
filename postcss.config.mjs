// Using postcss for the fluid function

export default {
  plugins: {
    "@lehoczky/postcss-fluid": {
      min: "375px", // default min width
      max: "1296px", // default max (container + gutter) width
    },
  },
};
