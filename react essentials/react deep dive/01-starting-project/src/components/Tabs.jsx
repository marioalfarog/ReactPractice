
export default function Tabs({ children, buttons, ButtonContainer = "menu", ...props }) {
    //const ButtonContainer = buttonsContainer;
    return (
    <>
      <ButtonContainer>{buttons}</ButtonContainer>
      {children}
    </>
  );
}
