type Props = {
  text: string;
  onClick?: () => void;
  type?: "button" | "submit";
};

function Button({ text, onClick, type = "button" }: Props) {
  return (
    <button className="button-todos" type={type} onClick={onClick}>
      {text}
    </button>
  );
}

export default Button;
