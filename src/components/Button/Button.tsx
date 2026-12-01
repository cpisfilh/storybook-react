import "./Button.css";

interface Props {
  children: React.ReactNode,
  type?: "primary" | "secondary" | "tertiary",
}

const getStyles = (...args) => ["button", ...args].filter(Boolean).join(" ");

const Button = ({ children, type }: Props) => {
  return (
    <button className={getStyles(type)}>
      {children}
    </button>
  )
}

export default Button