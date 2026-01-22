import { Outlet, useNavigation } from "react-router-dom";
import MainNavigation from "../components/MainNavigation";

function RootLayout() {
  const nagivation = useNavigation();

  return (
    <>
      <MainNavigation />
      <main>
        {/* {nagivation.state === 'loading' && <p>Loading....</p>} */}
        <Outlet />
      </main>
    </>
  );
}

export default RootLayout;
