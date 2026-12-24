import { Container } from "@mui/material";
import PhoneIcon from "@mui/icons-material/Phone";
import PlaceOutlinedIcon from "@mui/icons-material/PlaceOutlined";
import EventOutlinedIcon from "@mui/icons-material/EventOutlined";
import WorkspacePremiumIcon from "@mui/icons-material/WorkspacePremium";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { Settings } from "./Settings";
import { Link, useHistory } from "react-router-dom";
import { useGlobals } from "../../hooks/useGlobals";
import "../../../css/userPage.css";
import { serverApi } from "../../../lib/config";
import { MemberType } from "../../../lib/enums/member.enum";

export default function UserPage() {
  const history = useHistory();
  const { authMember } = useGlobals();

  if (!authMember) history.push("/");

  const image = authMember?.memberImage
    ? `${serverApi}/${authMember.memberImage}`
    : "/icons/default-user.svg";

  // profil qanchalik to'ldirilgani
  const checks = [
    authMember?.memberImage,
    authMember?.memberPhone,
    authMember?.memberAddress,
    authMember?.memberDesc,
  ];
  const percent = Math.round(
    (checks.filter(Boolean).length / checks.length) * 100,
  );

  return (
    <div className={"user-page"}>
      <Container>
        <section className={"mp-hero"}>
          <div className={"mp-avatar"}>
            <img src={image} alt="Profile" />
            <img
              className={"mp-badge"}
              src={
                authMember?.memberType === MemberType.RESTAURNT
                  ? "/icons/restaurant.svg"
                  : "/icons/user-badge.svg"
              }
              alt=""
            />
          </div>
          <div className={"mp-who"}>
            <span className={"mp-chip"}>{authMember?.memberType}</span>
            <h1>{authMember?.memberNick}</h1>
            <p>
              {authMember?.memberDesc
                ? authMember.memberDesc
                : "No description yet"}
            </p>
          </div>
          <div className={"mp-points"}>
            <WorkspacePremiumIcon />
            <strong>{authMember?.memberPoint ?? 0}</strong>
            <span>Points</span>
          </div>
        </section>

        <div className={"mp-grid"}>
          <aside className={"mp-side"}>
            <div className={"mp-card"}>
              <div className={"mp-progress-head"}>
                <h3>Profile strength</h3>
                <strong>{percent}%</strong>
              </div>
              <div className={"mp-progress"}>
                <i style={{ width: `${percent}%` }} />
              </div>
              <p>
                {percent === 100
                  ? "Great, your profile is complete."
                  : "Add a photo, address and description to complete it."}
              </p>
            </div>

            <div className={"mp-card mp-facts"}>
              <div>
                <PhoneIcon />
                {authMember?.memberPhone ?? "no phone"}
              </div>
              <div>
                <PlaceOutlinedIcon />
                {authMember?.memberAddress
                  ? authMember.memberAddress
                  : "no address"}
              </div>
              {authMember?.createdAt ? (
                <div>
                  <EventOutlinedIcon />
                  Member since {new Date(authMember.createdAt).getFullYear()}
                </div>
              ) : null}
            </div>

            <div className={"mp-card mp-links"}>
              <Link to="/orders">
                My orders <ArrowForwardIcon />
              </Link>
              <Link to="/products">
                Browse the menu <ArrowForwardIcon />
              </Link>
            </div>
          </aside>

          <section className={"mp-card mp-edit"}>
            <h2>Edit profile</h2>
            <p>Update your details for faster delivery</p>
            <Settings />
          </section>
        </div>
      </Container>
    </div>
  );
}
