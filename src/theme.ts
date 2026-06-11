import { extendTheme, type ThemeConfig } from "@chakra-ui/react"

// 1. Add your color mode config
const config: ThemeConfig = {
  initialColorMode: "dark", // Starts the app in dark mode
  useSystemColorMode: false,
}

// 2. Extend the theme
const theme = extendTheme({ config })

export default theme
