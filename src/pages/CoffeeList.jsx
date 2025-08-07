import React, { useEffect } from "react";
import { apiKey, baseUrl } from "../config";

async function getCoffee() {
  try {
    const response = await fetch(`${baseUrl}/resource/coffees`, {
      headers: {
        "Content-Type": "appcation/json",
        "X-bypass-token": apiKey,
      },
    });
    if (!response.ok) throw new Error("Page not found");
    console.log(response);
  } catch (error) {}
}
const Coffeelist = () => {
  useEffect(() => {
    getCoffee();
  }, []);
  return <div>hello</div>;
};

export default Coffeelist;
