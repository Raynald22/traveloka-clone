import localFont from "next/font/local";

export const godwit = localFont({
    src: [
        { path: "../public/fonts/GodwitText-Regular.woff2", weight: "400" },
        { path: "../public/fonts/GodwitText-Medium.woff2", weight: "500" },
        { path: "../public/fonts/GodwitText-SemiBold.woff2", weight: "600" },
        { path: "../public/fonts/GodwitText-Bold.woff2", weight: "700" },
        { path: "../public/fonts/GodwitText-ExtraBold.woff2", weight: "800" },
    ],
    variable: "--font-godwit",
    display: "swap",
});