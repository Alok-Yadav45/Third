import Image from "next/image";
import styles from "./page.module.css";

export default function Home() {
  return (
    <>
    <div className="container-1">
      <div className="box-one">Box One</div>
      <div className="box-two">Box Two</div>
      <div className="box-three">Box Three</div>
    </div>
    <div className="container-2">
      <div className="box-four">Box One</div>
      <div className="box-five">Box Two</div>
      <div className="box-six">Box Three</div>
    </div>
     <div className="container-3">
      <div className="box-seven">Box One</div>
      <div className="box-eight">Box Two</div>
      <div className="box-nine">Box Three</div>
    </div>
    </> 
  );
}
