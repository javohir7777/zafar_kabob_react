import { Link } from "react-router-dom";
import { useGlobals } from "../../hooks/useGlobals";

export default function Footer() {
  const { authMember } = useGlobals();

  return (
    <footer className={"footer"}>
      <div className={"wrap footer-grid"}>
        <div>
          <Link to="/" className={"footer-logo"}>
            Zafar <span>Kabob</span>
          </Link>
          <p>
            Our goal is to enter the global market and bring the taste of Zafar
            Kabob to people.
          </p>
          <div className={"socials"}>
            {["facebook", "twitter", "instagram", "youtube"].map((name) => (
              <img key={name} src={`/icons/${name}.svg`} alt={name} />
            ))}
          </div>
        </div>
        <div>
          <h4>Sections</h4>
          <Link to="/">Home</Link>
          <Link to="/products">Products</Link>
          {authMember && <Link to="/orders">Orders</Link>}
          <Link to="/help">Help</Link>
        </div>
        <div>
          <h4>Find us</h4>
          <span>Uzbekistan, Karshi</span>
          <a href="tel:+998996786762">+998 99 678 67 62</a>
          <a href="mailto:javohirjumayev7777@gmail.com">
            javohirjumayev7777@gmail.com
          </a>
        </div>
      </div>
    </footer>
  );
}
