import logoImage from "./logo.svg";

export const brandAssets = {
  logo: {
    src: logoImage,
    alt: "GTD checkmark logo",
    bg: "var(--brand-logo-bg)",
    position: {
      top: "50%",
      left: "50%",
      width: {
        sm: "100%",
        lg: "100%",
      },
    },
  },
  banners: {
    welcome: "/src/assets/bot-welcome-640x360.png",
    illustrationCentered: "/src/assets/bot-banner-illustration-centered.jpg",
    illustrationAlt: "/src/assets/bot-banner-illustration-alt.jpg",
  },
  favicon: "/favicon.ico",
  appleTouchIcon: "/apple-touch-icon.png",
};

export default brandAssets;
