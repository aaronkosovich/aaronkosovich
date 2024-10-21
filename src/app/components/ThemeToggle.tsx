// // components/ThemeToggle.tsx

// "use client"

// import * as React from "react"
// import { useEffect, useState } from "react"
// import { Switch } from "../components/Switch"

// export default function ThemeToggle() {
//   const [theme, setTheme] = useState("light")

//   useEffect(() => {
//     const savedTheme = localStorage.getItem("theme")
//     if (savedTheme) {
//       setTheme(savedTheme)
//       document.documentElement.classList.toggle("theme-dark", savedTheme === "dark")
//     } else {
//       const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches
//       setTheme(prefersDark ? "dark" : "light")
//       document.documentElement.classList.toggle("theme-dark", prefersDark)
//     }
//   }, [])

//   const toggleTheme = () => {
//     const newTheme = theme === "light" ? "dark" : "light"
//     setTheme(newTheme)
//     document.documentElement.classList.toggle("theme-dark", newTheme === "dark")
//     localStorage.setItem("theme", newTheme)
//   }

//   return (
//     <div className="fixed top-4 right-4 p-2 z-50">
//       <Switch
//         checked={theme === "dark"}
//         onCheckedChange={toggleTheme}
//         aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
//         className="bg-gray-200 dark:bg-gray-800" // Add some base styling
//       />
//     </div>
//   )
// }
