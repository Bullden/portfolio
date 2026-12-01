import { THEME_STORAGE_KEY } from "@/lib/theme";

// Sets the saved theme before the page shows up, so there's no dark flash on reload
const script = `try{if(localStorage.getItem("${THEME_STORAGE_KEY}")==="light")document.documentElement.classList.remove("dark")}catch(e){}`;

export function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
