import { Preview } from "@storybook/angular";
// Import design token SCSS (ensure build outputs CSS if needed)
import '../tokens/scss/_custom-common.scss';

const preview: Preview = {
  parameters: {
    backgrounds: {
      default: "light",
      values: [
        { name: "light", value: "#ffffff" },
        { name: "dark", value: "#000000" }
      ]
    }
  },
  decorators: [
    (story, context) => {
      const theme = context.globals["theme"] || "light";
      document.documentElement.setAttribute("data-theme", theme);
      return story();
    }
  ],
  globalTypes: {
    theme: {
      name: "Theme",
      description: "Global theme switcher",
      defaultValue: "light",
      toolbar: {
        icon: "circlehollow",
        items: ["light", "dark"]
      }
    }
  }
};

export default preview;
