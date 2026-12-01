export const TAGS = [
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
] as const;

export type Tag = (typeof TAGS)[number];

export interface Props {
  type?: Tag;
  text: string;
}

const Title = ({ type = "h1", text }: Props) => {
  const componentByTag: Record<Tag, React.ReactNode> = {
    h1: <h1>{text}</h1>,
    h2: <h2>{text}</h2>,
    h3: <h3>{text}</h3>,
    h4: <h4>{text}</h4>,
    h5: <h5>{text}</h5>,
    h6: <h6>{text}</h6>,
  };

  return componentByTag[type];
};

export default Title;