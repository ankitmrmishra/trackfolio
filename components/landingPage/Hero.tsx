import { cn } from "@/lib/utils";
import { Arimo } from "next/font/google";
import { Button } from "../ui/button";
import Image from "next/image";
const ArimoFont = Arimo({ weight: "400", subsets: ["latin"] });
export default function Hero() {
  return (
    <div
      className={cn(
        "px-4  flex flex-col md:items-center max-h-screen py-12 overflow-clip",
        ArimoFont.className
      )}
    >
      {/* heading goes here  */}
      <h1 className="text-5xl  leading-tight font-bold  md:text-6xl lg:text-7xl max-w-5xl md:text-center">
        Your Entire{" "}
        <span className="italic font-medium text-primary">Crypto</span> Empire.
        One Beautiful{" "}
        <span className="italic font-medium text-primary">DashBoard</span>.
      </h1>
      {/* Subheading here  */}
      <div className="subheading  text-secondary-foreground text-xl  py-3 md:text-center max-w-3xl">
        <span>
          Track tokens, DeFi positions, and NFTs across Ethereum, Solana,
          Polygon, BSC, Arbitrum and 40+ chains. No more juggling explorers. No
          more spreadsheet chaos.
        </span>
      </div>
      {/* CTA Section */}
      <div className="flex  gap-2 my-6 ">
        <Button className="text-lg md:px-5 py-6">
          Connect Wallet(It's Free)
        </Button>
        <Button variant={"outline"} className="text-lg  md:px-5 py-6">
          Watch Demo
        </Button>
      </div>
      {/* DashBoard */}
      <div className=" rounded-lg relative flex justify-center items-center w-[95vw] p-1">
        <Image
          src={"./cryptocoins/eth.svg"}
          alt="dashboard image"
          width={100}
          height={100}
          className="object-cover absolute size-40 -top-20 left-0 hidden  md:flex"
        />{" "}
        <Image
          src={"./cryptocoins/sol.svg"}
          alt="dashboard image"
          width={100}
          height={100}
          className="object-cover absolute size-40 -top-28 right-0 -z-30 "
        />{" "}
        {/* <Image
          src={"./cryptocoins/btc.svg"}
          alt="dashboard image"
          width={100}
          height={100}
          className="object-cover absolute size-96 -z-30 -top-44 mx-auto hidden md:flex "
        /> */}
        <Image
          src={"./dashboard.svg"}
          alt="dashboard image"
          width={1000}
          height={1000}
          className="object-cover w-full z-10 border-primary border-2  "
        />
      </div>
    </div>
  );
}
