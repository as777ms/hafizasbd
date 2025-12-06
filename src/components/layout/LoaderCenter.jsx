import { ClipLoader } from "react-spinners";

export default function LoaderCenter() {
  return (
    <div style={{
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      height: "100vh",
      width: "100%",
    }}>
      <ClipLoader size={40} />
    </div>
  );
}
