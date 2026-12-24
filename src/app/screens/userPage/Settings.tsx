import PhotoCameraIcon from "@mui/icons-material/PhotoCamera";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import PhoneIcon from "@mui/icons-material/Phone";
import PlaceOutlinedIcon from "@mui/icons-material/PlaceOutlined";
import { useGlobals } from "../../hooks/useGlobals";
import { useState } from "react";
import { MemberUpdateInput } from "../../../lib/types/member";
import { T } from "../../../lib/types/common";
import {
  sweetErrorHandling,
  sweetTopSmallSuccessAlert,
} from "../../../lib/sweetAlert";
import { Messages, serverApi } from "../../../lib/config";
import MemberService from "../../services/MemberService";

export function Settings() {
  const { authMember, setAuthMember } = useGlobals();
  const [memberImage, setMemberImage] = useState<string>(
    authMember?.memberImage
      ? `${serverApi}/${authMember.memberImage}`
      : "/icons/default-user.svg",
  );
  const [memberUpdateInput, setMemberUpdateInput] = useState<MemberUpdateInput>(
    {
      memberNick: authMember?.memberNick,
      memberPhone: authMember?.memberPhone,
      memberAddress: authMember?.memberAddress,
      memberDesc: authMember?.memberDesc,
      memberImage: authMember?.memberImage,
    },
  );

  const [saving, setSaving] = useState<boolean>(false);

  /** HANDLERS **/
  const memberNickHandler = (e: T) => {
    memberUpdateInput.memberNick = e.target.value;
    setMemberUpdateInput({ ...memberUpdateInput });
  };
  const memberPhoneHandler = (e: T) => {
    memberUpdateInput.memberPhone = e.target.value;
    setMemberUpdateInput({ ...memberUpdateInput });
  };
  const memberAddressHandler = (e: T) => {
    memberUpdateInput.memberAddress = e.target.value;
    setMemberUpdateInput({ ...memberUpdateInput });
  };
  const memberDescriptionHandler = (e: T) => {
    memberUpdateInput.memberDesc = e.target.value;
    setMemberUpdateInput({ ...memberUpdateInput });
  };

  const handlerSubmitButton = async () => {
    try {
      if (!authMember) throw new Error(Messages.error2);
      if (
        memberUpdateInput.memberNick === "" ||
        memberUpdateInput.memberPhone === "" ||
        memberUpdateInput.memberAddress === "" ||
        memberUpdateInput.memberDesc === ""
      ) {
        throw new Error(Messages.error3);
      }

      setSaving(true);
      const member = new MemberService();
      const result = await member.updateMember(memberUpdateInput);

      await sweetTopSmallSuccessAlert("Modify successfully!", 700);
      setAuthMember(result);
    } catch (err) {
      console.log(err);
      sweetErrorHandling(err).then();
    } finally {
      setSaving(false);
    }
  };

  const handleImageViewer = (e: T) => {
    const file = e.target.files[0];
    if (!file) return; // tanlash bekor qilindi
    const fileType = file.type,
      validateImageTypes = ["image/jpg", "image/jpeg", "image/png"];
    if (!validateImageTypes.includes(fileType)) {
      sweetErrorHandling(Messages.error5).then();
    } else {
      if (file) {
        memberUpdateInput.memberImage = file;
        setMemberUpdateInput({ ...memberUpdateInput });
        setMemberImage(URL.createObjectURL(file));
      }
    }
  };

  return (
    <form
      className={"mp-form"}
      onSubmit={(e) => {
        e.preventDefault();
        handlerSubmitButton().then();
      }}
    >
      <div className={"mp-photo"}>
        <label className={"mp-photo-pick"}>
          <img src={memberImage} alt="Profile" />
          <span>
            <PhotoCameraIcon />
          </span>
          <input
            type="file"
            accept="image/jpeg,image/png"
            onChange={handleImageViewer}
          />
        </label>
        <div>
          <strong>Profile photo</strong>
          <p>Click the picture to change it. JPG, JPEG or PNG.</p>
        </div>
      </div>

      <div className={"mp-fields"}>
        <label className={"mp-field"}>
          <span>Username</span>
          <div>
            <PersonOutlineIcon />
            <input
              type="text"
              name="memberNick"
              placeholder="Username"
              value={memberUpdateInput.memberNick ?? ""}
              onChange={memberNickHandler}
            />
          </div>
        </label>
        <label className={"mp-field"}>
          <span>Phone</span>
          <div>
            <PhoneIcon />
            <input
              type="tel"
              name="memberPhone"
              placeholder="Phone number"
              value={memberUpdateInput.memberPhone ?? ""}
              onChange={memberPhoneHandler}
            />
          </div>
        </label>
        <label className={"mp-field wide"}>
          <span>Address</span>
          <div>
            <PlaceOutlinedIcon />
            <input
              type="text"
              name="memberAddress"
              placeholder="Delivery address"
              value={memberUpdateInput.memberAddress ?? ""}
              onChange={memberAddressHandler}
            />
          </div>
        </label>
        <label className={"mp-field wide"}>
          <span>About me</span>
          <div>
            <textarea
              name="memberDesc"
              rows={4}
              placeholder="Tell us about your favourite food"
              value={memberUpdateInput.memberDesc ?? ""}
              onChange={memberDescriptionHandler}
            />
          </div>
        </label>
      </div>

      <button type="submit" className={"mp-save"} disabled={saving}>
        {saving ? "Saving..." : "Save changes"}
      </button>
    </form>
  );
}
