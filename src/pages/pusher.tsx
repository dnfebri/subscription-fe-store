import React, { useEffect, useMemo, useState } from "react";
import PusherClient from "pusher-js";

export default function PusherView() {
  const [isMessages, setIsMessages] = useState<any>();

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const pusher = new PusherClient("5ecf8bc2d99a9c110ee5", {
    cluster: "ap1",
  });

  useMemo(() => {
    var channel = pusher.subscribe("test");
    channel.bind("pesan", function (data: any) {
      setIsMessages(data);
      console.log("PusherClient", data);
    });
    return () => {
      pusher.unsubscribe("test-channel");
    };
  }, [pusher]);
  return (
    <div>
      <p>pusher</p>
      {/* {isMessages.map((row: any, idx: number) => (
      ))} */}
      <div>
        <p>{isMessages?.msg}</p>
      </div>
    </div>
  );
}
