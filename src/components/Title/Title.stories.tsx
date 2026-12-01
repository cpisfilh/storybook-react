import type { Meta, StoryObj } from "@storybook/react-vite";
import Title, { TAGS } from "./Title";

const meta = {
  title: "Components/Title",
  component: Title,
  argTypes: {
    type: {
      control: "select",
      options: TAGS,
    },
  },
  tags: ["autodocs"],
} satisfies Meta<typeof Title>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    type: "h1",
    text: "This is a title",
  },
};