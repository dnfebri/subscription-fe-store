import { Layout, LayoutV2 } from "@/components/layout";
import React from "react";
import { IoIosClose } from "react-icons/io";

const home = () => {
  return (
    <Layout>
      <h1>Home</h1>
      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequuntur
        enim, quas dolorem optio quia nisi, cumque quibusdam ex qui, earum ut
        maxime aliquam sed nobis eligendi at possimus quidem animi.
      </p>
      <div className="flex items-center justify-center">
        <label htmlFor="modalTest" className="btn">
          open modal
        </label>
      </div>
      <input type="checkbox" id="modalTest" className="modal-toggle" />
      <div className="modal">
        <div className="relative modal-box">
          {/* <div className="modal-action">
          </div> */}
          <label
            htmlFor="modalTest"
            className="absolute cursor-pointer top-3 right-5"
          >
            <IoIosClose className="text-3xl" />
          </label>
          <h3 className="text-lg font-bold">Hello!</h3>
          <p className="py-4">This modal works with a hidden checkbox!</p>
        </div>
        <label className="modal-backdrop" htmlFor="modalTest" />
      </div>
    </Layout>
  );
};

export default home;
