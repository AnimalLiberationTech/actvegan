/**
 * Brand Static Assets Configuration
 *
 * Centralizes all brand static resources (logos, mascots, banners, favicons).
 * Swapping assets or tweaking logo presentation can be done here.
 */

import logoImage from "../../assets/logo.png";

export const brandAssets = {
  // Main brand logo / mascot
  logo: {
    src: logoImage,
    alt: "actFTA sheep mascot",
    bg: "var(--brand-logo-bg)",
    position: {
      top: "52%",
      left: "50%",
      width: {
        sm: "240%",
        lg: "180%",
      },
    },
  },

  // Telegram bot / promotional banners
  banners: {
    welcome: "/src/assets/bot-welcome-640x360.png",
    illustrationCentered: "/src/assets/bot-banner-illustration-centered.jpg",
    illustrationAlt: "/src/assets/bot-banner-illustration-alt.jpg",
  },

  // Favicons
  favicon: "/favicon.ico",
  appleTouchIcon: "/apple-touch-icon.png",
};

export default brandAssets;
