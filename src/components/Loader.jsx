import React from "react";
import { RotateLoader } from "react-spinners";
import styles from "./Loader.module.css";

const Loader = () => {
  return (
    <div className={styles.loader}>
      <RotateLoader color="#fe5d42" size={15} speedMultiplier={.6} />
    </div>
  );
};

export default Loader;
