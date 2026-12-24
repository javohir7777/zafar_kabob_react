import React, { FormEvent, useState } from "react";
import { Dialog, IconButton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import PhoneIcon from "@mui/icons-material/Phone";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import { Messages } from "../../../lib/config";
import { LoginInput, MemberInput } from "../../../lib/types/member";
import MemberService from "../../services/MemberService";
import { sweetErrorHandling } from "../../../lib/sweetAlert";
import { useGlobals } from "../../hooks/useGlobals";
import Sphere from "../../screens/homePage/Sphere";

interface AuthenticationModalProps {
  signupOpen: boolean;
  loginOpen: boolean;
  handleSignupClose: () => void;
  handleLoginClose: () => void;
}

export default function AuthenticationModal(props: AuthenticationModalProps) {
  const { signupOpen, loginOpen, handleSignupClose, handleLoginClose } = props;
  const [memberNick, setMemberNick] = useState<string>("");
  const [memberPhone, setMemberPhone] = useState<string>("");
  const [memberPassword, setMemberPassword] = useState<string>("");
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const { setAuthMember } = useGlobals();

  /** HANDLERS **/

  // oyna yopilganda parol tozalanadi
  const resetSecret = () => {
    setMemberPassword("");
    setShowPassword(false);
  };
  const closeSignup = () => {
    resetSecret();
    handleSignupClose();
  };
  const closeLogin = () => {
    resetSecret();
    handleLoginClose();
  };

  const handleSignupRequest = async () => {
    try {
      const isFulFill =
        memberNick !== "" && memberPhone !== "" && memberPassword !== "";
      if (!isFulFill) throw new Error(Messages.error3);

      const signupInput: MemberInput = {
        memberNick: memberNick,
        memberPhone: memberPhone,
        memberPassword: memberPassword,
      };

      const member = new MemberService();
      const result = await member.signup(signupInput);

      setAuthMember(result);
      closeSignup();
    } catch (err) {
      console.log(err);
      closeSignup();
      sweetErrorHandling(err).then();
    }
  };

  const handleLoginRequest = async () => {
    try {
      const isFulFill = memberNick !== "" && memberPassword !== "";
      if (!isFulFill) throw new Error(Messages.error3);

      const loginInput: LoginInput = {
        memberNick: memberNick,
        memberPassword: memberPassword,
      };

      const member = new MemberService();
      const result = await member.login(loginInput);

      setAuthMember(result);
      closeLogin();
    } catch (err) {
      console.log(err);
      closeLogin();
      sweetErrorHandling(err).then();
    }
  };

  const renderDialog = (isSignup: boolean) => (
    <Dialog
      open={isSignup ? signupOpen : loginOpen}
      onClose={isSignup ? closeSignup : closeLogin}
      maxWidth={false}
      slotProps={{ paper: { className: "auth-card" } }}
    >
      <IconButton
        className={"am-close"}
        aria-label={"close"}
        onClick={isSignup ? closeSignup : closeLogin}
      >
        <CloseIcon />
      </IconButton>

      <div className={"am-side"}>
        <Sphere />
      </div>

      <form
        className={"am-form"}
        onSubmit={async (e: FormEvent) => {
          e.preventDefault();
          if (loading) return;
          setLoading(true);
          await (isSignup ? handleSignupRequest() : handleLoginRequest());
          setLoading(false);
        }}
      >
        <h2>{isSignup ? "Create account" : "Welcome back"}</h2>
        <p className={"am-sub"}>
          {isSignup
            ? "Sign up to order your favourite dishes"
            : "Login to continue your order"}
        </p>

        <label className={"am-field"}>
          <PersonOutlineIcon />
          <input
            aria-label={"username"}
            placeholder={"Username"}
            autoComplete={"username"}
            required
            autoFocus
            value={memberNick}
            onChange={(e) => setMemberNick(e.target.value)}
          />
        </label>

        {isSignup ? (
          <label className={"am-field"}>
            <PhoneIcon />
            <input
              type={"tel"}
              aria-label={"phone number"}
              placeholder={"Phone number"}
              autoComplete={"tel"}
              required
              value={memberPhone}
              onChange={(e) => setMemberPhone(e.target.value)}
            />
          </label>
        ) : null}

        <div className={"am-field"}>
          <LockOutlinedIcon />
          <input
            type={showPassword ? "text" : "password"}
            aria-label={"password"}
            placeholder={"Password"}
            autoComplete={isSignup ? "new-password" : "current-password"}
            required
            value={memberPassword}
            onChange={(e) => setMemberPassword(e.target.value)}
          />
          <button
            type={"button"}
            aria-label={showPassword ? "Hide password" : "Show password"}
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
          </button>
        </div>

        <button type={"submit"} className={"am-submit"} disabled={loading}>
          {loading ? "Please wait..." : isSignup ? "Sign up" : "Login"}
        </button>
      </form>
    </Dialog>
  );

  return (
    <div>
      {renderDialog(true)}
      {renderDialog(false)}
    </div>
  );
}
