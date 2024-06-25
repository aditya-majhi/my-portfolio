import React from "react";
import { TiTick } from "react-icons/ti";
import { motion } from "framer-motion";

const Notification = (props) => {
  return (
    <motion.div
      className="w-[380px] h-[60px] bg-white absolute z-50 right-[10px] rounded-sm flex space-x-3 items-center px-3 shadow-md"
      initial={{
        x: "100vw",
      }}
      animate={{
        x: 0,
        transition: {
          duration: 0.4,
        },
      }}
    >
      <TiTick
        className={`text-2xl ${
          props.send?.success ? "text-green-800" : "text-red-800"
        }`}
      />
      <p className="font-rubik">{props.send?.message}</p>
    </motion.div>
  );
};

export default Notification;
