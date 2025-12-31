import react from "eslint-plugin-react";
import reactNative from "eslint-plugin-react-native";
import babelParser from "@babel/eslint-parser";
import { FlatCompat } from "@eslint/eslintrc";

const compat = new FlatCompat();

export default [

  {
    plugins: {
      react,
      "react-native": reactNative
    },

    settings: {
      react: {
        version: "detect"
      }
    },

    languageOptions: {
      parser: babelParser,
      parserOptions: {
        requireConfigFile: false,
        babelOptions: {
          presets: ["@babel/preset-react"]
        }
      },
      globals: {
        __DEV__: "readonly",
        fetch: "readonly",
        FormData: "readonly",
        Request: "readonly",
        Response: "readonly",
        Headers: "readonly",
        navigator: "readonly",
        console: "readonly",
        setTimeout: "readonly",
        clearTimeout: "readonly",
        setInterval: "readonly",
        clearInterval: "readonly"
      }
    }
  },

  // Extends
  ...compat.extends("plugin:react/recommended"),

  // Tus reglas deben ir al final para sobrescribir las del extend
  {
    rules: {
      "react/prop-types": "off",
      "react/react-in-jsx-scope": "off"
    }
  }
];
