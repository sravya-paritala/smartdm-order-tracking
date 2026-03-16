import React from 'react';
import { ImageBackground, StyleSheet, View } from 'react-native';

const softSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="2200" viewBox="0 0 1200 2200">
  <defs>
    <linearGradient id="g1" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#f8f2ff"/>
      <stop offset="100%" stop-color="#f2e6fb"/>
    </linearGradient>
    <radialGradient id="g2" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#caa7ef" stop-opacity="0.35"/>
      <stop offset="100%" stop-color="#caa7ef" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1200" height="2200" fill="url(#g1)"/>
  <circle cx="220" cy="360" r="220" fill="url(#g2)"/>
  <circle cx="980" cy="640" r="260" fill="url(#g2)"/>
  <circle cx="340" cy="1480" r="280" fill="url(#g2)"/>
  <circle cx="920" cy="1840" r="240" fill="url(#g2)"/>
  <g stroke="#b78be8" stroke-opacity="0.25" fill="none" stroke-width="2">
    <path d="M80 2050 C120 1950, 130 1820, 110 1700"/>
    <path d="M130 2000 C180 1940, 220 1840, 210 1740"/>
    <path d="M1020 2100 C980 1960, 990 1810, 1040 1660"/>
    <path d="M950 2080 C920 1970, 900 1860, 930 1750"/>
  </g>
</svg>`;

const BACKGROUND_URI = `data:image/svg+xml;utf8,${encodeURIComponent(softSvg)}`;

export const SoftBackground = ({ children }) => (
  <View style={styles.root}>
    <ImageBackground source={{ uri: BACKGROUND_URI }} style={styles.bg} imageStyle={styles.bgImage}>
      <View style={styles.overlay}>{children}</View>
    </ImageBackground>
  </View>
);

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  bg: {
    flex: 1,
  },
  bgImage: {
    opacity: 0.2,
  },
  overlay: {
    flex: 1,
  },
});