import Image from "next/image";
import Link from "next/link";
export default function Home() {
  return (
    <div>
      <div className="first w-full flex flex-col items-center gap-4 p-10">
        <div className="info flex justify-center items-center gap-4 md:gap-8 mt-16">
          <h1 className="font-bold text-3xl md:text-5xl">Get Me A chai</h1>
          <img className="w-10 md:w-20" src="/tea.gif" alt="tea" />
        </div>
        <p className="text-2xl text-center">A crowdfunding platform for creators to fund their projects.</p>
        <p className="text-2xl text-center">A place where your fans can buy you a chai. Unleash the power of your fans and get your projects funded.</p>
        <div className="flex gap-4">
          <Link href="/login"><button type="button" className="text-white rounded-lg bg-linear-to-br from-purple-600 to-blue-500 hover:bg-linear-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5">Start Here</button></Link>
          <Link href="/about"><button type="button" className="text-white rounded-lg bg-linear-to-br from-purple-600 to-blue-500 hover:bg-linear-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5">Read More</button></Link>
        </div>
      </div>

      <div className="separate h-1 mt-10 bg-slate-800"></div>

      <div className="second flex flex-col items-center w-full p-10">
        <h2 className="text-3xl text-center mt-10 font-bold">Your Fans can buy you a Chai</h2>
        <div className="main flex flex-col md:flex-row justify-around items-center gap-8 md:gap-40 mt-10">
          <div className="info flex flex-col items-center gap-2">
            <img className="rounded-full bg-slate-500 w-24" src="/man.gif" alt="man" />
            <p className="font-bold text-center">Fans want to help</p>
            <p className="text-center">Your fans are available to support you</p>
          </div>
          <div className="info flex flex-col items-center gap-2">
            <img className="rounded-full bg-slate-500 w-24" src="/coin.gif" alt="coin" />
            <p className="font-bold text-center">Fans want to contribute</p>
            <p className="text-center">Your fans are willing to contribute financially</p>
          </div>
          <div className="info flex flex-col items-center gap-2">
            <img className="rounded-full bg-slate-500 w-24" src="/group.gif" alt="group" />
            <p className="font-bold text-center">Fans want to collaborate</p>
            <p className="text-center">Your fans are ready to collaborate with you</p>
          </div>
        </div>
      </div>

      <div className="separate h-1 mt-16 bg-slate-800"></div>

      <div className="third w-full">
        <h2 className="font-bold text-3xl text-center mt-10 mb-20">Learn More About Us</h2>
      </div>
    </div>
  );
}
