import { Font } from "@react-pdf/renderer"

// Colours of the STGC company profile, for every PDF
export const ink = "#14191d", orange = "#faa51a", soft = "#ffebc7", grey = "#545a5f", pale = "#f3f4f4"

// Helvetica has no Arabic letters, so those come from Almarai
Font.register({ family: "Almarai", src: "/fonts/almarai-regular.ttf" })
Font.register({ family: "Almarai-Bold", src: "/fonts/almarai-bold.ttf" })
export const regular = ["Helvetica", "Almarai"], bold = ["Helvetica-Bold", "Almarai-Bold"]
