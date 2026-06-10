import NavBar from "../components/NavBar";
import "../styles/globals.css";

function MyApp({
  Component,
  pageProps: { username, navBar = true, admin, ...rest },
}) {
  return (
    <div className="flex w-full h-full">
      {username && navBar && <NavBar admin={admin} />}
      <Component {...rest} username={username} admin={admin} />
    </div>
  );
}

export default MyApp;
