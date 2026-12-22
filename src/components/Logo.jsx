import { Link } from "react-router-dom";
import logo from "../assets/logo.png";

export default function Logo({ light = false }) {
  return (
    <Link to="/" className="logo" aria-label="Dialwala home">
      <img src={logo} alt="Dialwala" className={"logo-img" + (light ? " light" : "")} />
    </Link>
  );
}
